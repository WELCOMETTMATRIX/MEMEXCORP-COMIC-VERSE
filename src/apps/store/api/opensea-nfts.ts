// @ts-nocheck
import { NextResponse } from "@/lib/next-shims/server"

export const maxDuration = 30 // Allow streaming responses up to 30 seconds

export async function GET(req: Request) {
  const openseaApiKey = process.env.OPENSEA_API_KEY
  const { searchParams } = new URL(req.url)
  const collectionSlug = searchParams.get("collectionSlug")
  const contractAddress = searchParams.get("contractAddress") // For individual NFT fetch
  const tokenId = searchParams.get("tokenId") // For individual NFT fetch
  const chain = searchParams.get("chain") // For individual NFT fetch (e.g., "ethereum", "polygon")
  const contractOnlyAddress = searchParams.get("contractOnlyAddress") // For fetching all NFTs from a contract
  const chainForContract = searchParams.get("chainForContract") // For fetching all NFTs from a contract
  const limit = searchParams.get("limit") || "50" // Default to 50 NFTs per collection/contract call
  const next = searchParams.get("next") || "" // For pagination

  if (!openseaApiKey) {
    console.error("OpenSea API token not configured.")
    return NextResponse.json({ error: "OpenSea API token not configured." }, { status: 500 })
  }

  try {
    let url: string
    let isIndividualNftFetch = false

    if (contractAddress && tokenId && chain) {
      // Fetch a specific individual NFT
      url = `https://api.opensea.io/api/v2/chain/${chain}/contract/${contractAddress}/nfts/${tokenId}`
      isIndividualNftFetch = true
      console.log(`Fetching individual NFT from: ${url}`)
    } else if (contractOnlyAddress && chainForContract) {
      // Fetch all NFTs from a contract address on a specific chain
      url = `https://api.opensea.io/api/v2/chain/${chainForContract}/contract/${contractOnlyAddress}/nfts?limit=${limit}${next ? `&next=${next}` : ""}`
      console.log(`Fetching all NFTs from contract: ${url}`)
    } else if (collectionSlug) {
      // Fetch a collection's assets by slug
      url = `https://api.opensea.io/api/v2/collection/${collectionSlug}/nfts?limit=${limit}${next ? `&next=${next}` : ""}`
      console.log(`Fetching collection NFTs from: ${url}`)
    } else {
      return NextResponse.json(
        {
          error:
            "Collection slug, or contract address/token ID/chain, or contractOnlyAddress/chainForContract is required.",
        },
        { status: 400 },
      )
    }

    const response = await fetch(url, {
      headers: {
        "X-API-KEY": openseaApiKey,
        Accept: "application/json",
      },
    })

    if (!response.ok) {
      const errorData = await response.json()
      console.error(
        `OpenSea API error for ${collectionSlug || (contractAddress && tokenId ? `${chain}/${contractAddress}/${tokenId}` : contractOnlyAddress && chainForContract ? `${chainForContract}/${contractOnlyAddress}` : "unknown")}:`,
        errorData,
      )
      return NextResponse.json(
        {
          error: `Failed to fetch NFTs: ${collectionSlug || (contractAddress && tokenId ? `${chain}/${contractAddress}/${tokenId}` : contractOnlyAddress && chainForContract ? `${chainForContract}/${contractOnlyAddress}` : "unknown")}`,
          details: errorData,
        },
        { status: response.status },
      )
    }

    const data = await response.json()

    if (isIndividualNftFetch) {
      // For individual NFT fetch, the API returns a single 'nft' object directly
      console.log(`Successfully fetched individual NFT: ${data.nft?.identifier || "N/A"}.`)
      return NextResponse.json({ nfts: data.nft ? [data.nft] : [] }) // Wrap single NFT in an array for consistent client-side handling
    } else {
      // For collection or contract-wide fetch, the API returns an 'nfts' array
      console.log(`Successfully fetched ${data.nfts?.length || 0} NFTs.`)
      return NextResponse.json(data)
    }
  } catch (error: any) {
    console.error(
      `Error fetching OpenSea NFTs for ${collectionSlug || (contractAddress && tokenId ? `${chain}/${contractAddress}/${tokenId}` : contractOnlyAddress && chainForContract ? `${chainForContract}/${contractOnlyAddress}` : "unknown")}:`,
      error.message,
    )
    return NextResponse.json({ error: `Failed to fetch OpenSea NFTs.`, details: error.message }, { status: 500 })
  }
}
