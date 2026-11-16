// @ts-nocheck

import { useState, useEffect } from "react"
import { useActiveAccount } from "thirdweb/react"
import { createThirdwebClient, getContract } from "thirdweb"
import { polygon } from "thirdweb/chains"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ExternalLink, Heart, Share2, Play, Search, Filter } from "lucide-react"

const client = createThirdwebClient({
  clientId: "88cefcee7eddef4c2b78e1e08c5395fd",
})

const COLLECTIONS = {
  MEMEXCORP: {
    address: "0xa41992Ad661E48C06931493e94f25816C3f1b4dD",
    name: "MEMEXCORP",
    description: "The legendary blockchain hero collection",
  },
  SPACE_GEMS: {
    address: "0x45879A7eE8fd364a510ede80418254cC039A2F67",
    name: "Space Gems",
    description: "Cosmic artifacts saved by MEMEXCORP",
  },
  EVIL_DOGES: {
    address: "0x8D78529E297F4BF08e19Ee24Fb81C6659666AFdA",
    name: "Evil Doges",
    description: "The dark forces defeated by our hero",
  },
  DRIPPING_DOGES: {
    address: "0x7Df5F1D15cb16e6544152a09c3Fd94581B5C7c06",
    name: "Dripping Doges",
    description: "Allies who helped save the universe",
  },
}

const MEMEXCORP_ABI = [
  {
    inputs: [{ internalType: "string", name: "collectionName", type: "string" }],
    stateMutability: "nonpayable",
    type: "constructor",
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: "address", name: "account", type: "address" },
      { indexed: true, internalType: "address", name: "operator", type: "address" },
      { indexed: false, internalType: "bool", name: "approved", type: "bool" },
    ],
    name: "ApprovalForAll",
    type: "event",
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: "address", name: "previousOwner", type: "address" },
      { indexed: true, internalType: "address", name: "newOwner", type: "address" },
    ],
    name: "OwnershipTransferred",
    type: "event",
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: "address", name: "operator", type: "address" },
      { indexed: true, internalType: "address", name: "from", type: "address" },
      { indexed: true, internalType: "address", name: "to", type: "address" },
      { indexed: false, internalType: "uint256[]", name: "ids", type: "uint256[]" },
      { indexed: false, internalType: "uint256[]", name: "values", type: "uint256[]" },
    ],
    name: "TransferBatch",
    type: "event",
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, internalType: "address", name: "operator", type: "address" },
      { indexed: true, internalType: "address", name: "from", type: "address" },
      { indexed: true, internalType: "address", name: "to", type: "address" },
      { indexed: false, internalType: "uint256", name: "id", type: "uint256" },
      { indexed: false, internalType: "uint256", name: "value", type: "uint256" },
    ],
    name: "TransferSingle",
    type: "event",
  },
  {
    anonymous: false,
    inputs: [
      { indexed: false, internalType: "string", name: "value", type: "string" },
      { indexed: true, internalType: "uint256", name: "id", type: "uint256" },
    ],
    name: "URI",
    type: "event",
  },
  {
    inputs: [
      { internalType: "address", name: "account", type: "address" },
      { internalType: "uint256", name: "id", type: "uint256" },
    ],
    name: "balanceOf",
    outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [
      { internalType: "address[]", name: "accounts", type: "address[]" },
      { internalType: "uint256[]", name: "ids", type: "uint256[]" },
    ],
    name: "balanceOfBatch",
    outputs: [{ internalType: "uint256[]", name: "", type: "uint256[]" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [
      { internalType: "address", name: "account", type: "address" },
      { internalType: "uint256", name: "id", type: "uint256" },
      { internalType: "uint256", name: "value", type: "uint256" },
    ],
    name: "burn",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [
      { internalType: "address", name: "account", type: "address" },
      { internalType: "uint256[]", name: "ids", type: "uint256[]" },
      { internalType: "uint256[]", name: "values", type: "uint256[]" },
    ],
    name: "burnBatch",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [{ internalType: "uint256", name: "id", type: "uint256" }],
    name: "exists",
    outputs: [{ internalType: "bool", name: "", type: "bool" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [
      { internalType: "address", name: "_owner", type: "address" },
      { internalType: "address", name: "_operator", type: "address" },
    ],
    name: "isApprovedForAll",
    outputs: [{ internalType: "bool", name: "isOperator", type: "bool" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [
      { internalType: "string", name: "tokenUri", type: "string" },
      { internalType: "uint256", name: "supply", type: "uint256" },
      { internalType: "address", name: "royaltiesWallet", type: "address" },
      { internalType: "uint32", name: "royaltiesPercent", type: "uint32" },
    ],
    name: "mint",
    outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [],
    name: "name",
    outputs: [{ internalType: "string", name: "", type: "string" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "owner",
    outputs: [{ internalType: "address", name: "", type: "address" }],
    stateMutability: "view",
    type: "function",
  },
  { inputs: [], name: "renounceOwnership", outputs: [], stateMutability: "nonpayable", type: "function" },
  {
    inputs: [
      { internalType: "uint256", name: "tokenId", type: "uint256" },
      { internalType: "uint256", name: "salePrice", type: "uint256" },
    ],
    name: "royaltyInfo",
    outputs: [
      { internalType: "address", name: "receiver", type: "address" },
      { internalType: "uint256", name: "royaltyAmount", type: "uint256" },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [
      { internalType: "address", name: "from", type: "address" },
      { internalType: "address", name: "to", type: "address" },
      { internalType: "uint256[]", name: "ids", type: "uint256[]" },
      { internalType: "uint256[]", name: "amounts", type: "uint256[]" },
      { internalType: "bytes", name: "data", type: "bytes" },
    ],
    name: "safeBatchTransferFrom",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [
      { internalType: "address", name: "from", type: "address" },
      { internalType: "address", name: "to", type: "address" },
      { internalType: "uint256", name: "id", type: "uint256" },
      { internalType: "uint256", name: "amount", type: "uint256" },
      { internalType: "bytes", name: "data", type: "bytes" },
    ],
    name: "safeTransferFrom",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [
      { internalType: "address", name: "operator", type: "address" },
      { internalType: "bool", name: "approved", type: "bool" },
    ],
    name: "setApprovalForAll",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [{ internalType: "address", name: "a", type: "address" }],
    name: "setAuthorizedMinter",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [{ internalType: "string", name: "collectionName", type: "string" }],
    name: "setName",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [{ internalType: "bytes4", name: "interfaceId", type: "bytes4" }],
    name: "supportsInterface",
    outputs: [{ internalType: "bool", name: "", type: "bool" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [{ internalType: "uint256", name: "id", type: "uint256" }],
    name: "totalSupply",
    outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [{ internalType: "address", name: "newOwner", type: "address" }],
    name: "transferOwnership",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [{ internalType: "uint256", name: "id", type: "uint256" }],
    name: "uri",
    outputs: [{ internalType: "string", name: "", type: "string" }],
    stateMutability: "view",
    type: "function",
  },
]

const processImageUrl = (url: string | undefined): string => {
  if (!url) return "/memexcorp-nft-placeholder.png"

  // Handle IPFS URLs with multiple gateway fallbacks
  if (url.startsWith("ipfs://")) {
    const hash = url.replace("ipfs://", "")
    return `https://gateway.pinata.cloud/ipfs/${hash}`
  }

  // Handle Rarible IPFS format
  if (url.includes("ipfs/")) {
    const hash = url.split("ipfs/")[1]
    return `https://gateway.pinata.cloud/ipfs/${hash}`
  }

  // Handle relative URLs
  if (url.startsWith("/")) {
    return `https://gateway.pinata.cloud${url}`
  }

  // Handle data URLs and regular URLs
  if (url.startsWith("data:") || url.startsWith("http")) {
    return url
  }

  // Fallback for any other format
  return url
}

const isVideoUrl = (url: string): boolean => {
  const videoExtensions = [".mp4", ".webm", ".ogg", ".mov", ".avi"]
  const lowerUrl = url.toLowerCase()
  return videoExtensions.some((ext) => lowerUrl.includes(ext)) || lowerUrl.includes("video")
}

const fetchFromOpenSea = async (contractAddress: string) => {
  try {
    console.log(`[v0] Fetching from OpenSea API for ${contractAddress}`)
    const response = await fetch(`https://api.opensea.io/api/v2/collection/polygon/${contractAddress}/nfts?limit=200`, {
      headers: {
        "X-API-KEY": "115c9baafd674dcfa3f4c72714f6433a",
        Accept: "application/json",
      },
    })
    if (response.ok) {
      const data = await response.json()
      console.log(`[v0] OpenSea API success for ${contractAddress}:`, response.status)
      return (
        data.nfts?.map((nft: any) => ({
          id: nft.identifier,
          name: nft.name || `Token #${nft.identifier}`,
          image: processImageUrl(nft.image_url || nft.display_image_url || nft.metadata?.image),
          description: nft.description || nft.metadata?.description,
          tokenId: nft.identifier,
          contractAddress,
          source: "opensea",
          permalink: `https://opensea.io/assets/polygon/${contractAddress}/${nft.identifier}`,
          animation_url:
            nft.animation_url || nft.metadata?.animation_url
              ? processImageUrl(nft.animation_url || nft.metadata?.animation_url)
              : null,
          attributes: nft.metadata?.attributes,
        })) || []
      )
    }
  } catch (error) {
    console.log(`[v0] OpenSea API failed for ${contractAddress}:`, error)
  }
  return []
}

const fetchFromRarible = async (contractAddress: string) => {
  try {
    console.log(`[v0] Fetching from Rarible API for ${contractAddress}`)
    const response = await fetch(
      `https://api.rarible.org/v0.1/items/byCollection?collection=POLYGON:${contractAddress}&size=200`,
      {
        headers: {
          "X-API-KEY": "28f047b4-714c-4ae6-8bf7-7cfaf4617573",
          Accept: "application/json",
        },
      },
    )
    if (response.ok) {
      const data = await response.json()
      console.log(`[v0] Rarible API success for ${contractAddress}:`, response.status)
      return (
        data.items?.map((item: any) => ({
          id: item.id,
          name: item.meta?.name || `Token #${item.tokenId}`,
          image: processImageUrl(item.meta?.image || item.meta?.content?.[0]?.url),
          description: item.meta?.description,
          tokenId: item.tokenId,
          contractAddress,
          source: "rarible",
          permalink: `https://rarible.com/token/polygon/${contractAddress}:${item.tokenId}`,
          animation_url:
            item.meta?.animation_url || item.meta?.content?.find((c: any) => c.representation === "ORIGINAL")?.url
              ? processImageUrl(
                  item.meta?.animation_url ||
                    item.meta?.content?.find((c: any) => c.representation === "ORIGINAL")?.url,
                )
              : null,
          attributes: item.meta?.attributes,
        })) || []
      )
    }
  } catch (error) {
    console.log(`[v0] Rarible API failed for ${contractAddress}:`, error)
  }
  return []
}

const fetchNFTsFromContract = async (contractAddress: string) => {
  try {
    console.log(`[v0] Fetching NFTs directly from contract ${contractAddress}`)
    const contract = getContract({
      client,
      chain: polygon,
      address: contractAddress,
      abi: MEMEXCORP_ABI,
    })

    const { readContract } = await import("thirdweb")

    let maxTokenId = 144 // Default fallback

    try {
      // Try different methods to get the token count
      const supply = await readContract({
        contract,
        method: "totalSupply",
        params: [BigInt(1)],
      })
      console.log(`[v0] Contract total supply:`, supply)
      // Convert BigInt to number safely
      maxTokenId = Number(supply.toString())
    } catch (e) {
      console.log(`[v0] Could not read total supply, using default:`, maxTokenId)
    }

    const nftPromises = Array.from({ length: Math.min(maxTokenId, 200) }, async (_, i) => {
      const tokenId = i + 1
      try {
        const uri = await readContract({
          contract,
          method: "uri",
          params: [BigInt(tokenId)],
        })

        if (uri) {
          // Process IPFS URIs
          let metadataUrl = uri
          if (uri.startsWith("ipfs://")) {
            metadataUrl = `https://gateway.pinata.cloud/ipfs/${uri.replace("ipfs://", "")}`
          }

          // Fetch metadata from URI
          const metadataResponse = await fetch(metadataUrl)
          const metadata = await metadataResponse.json()

          return {
            id: tokenId.toString(),
            name: metadata.name || `Token #${tokenId}`,
            image: processImageUrl(metadata.image),
            description: metadata.description,
            tokenId: tokenId.toString(),
            contractAddress,
            source: "contract",
            attributes: metadata.attributes,
            animation_url: metadata.animation_url ? processImageUrl(metadata.animation_url) : null,
          }
        }
      } catch (error) {
        console.log(`[v0] Failed to fetch token ${tokenId}:`, error)
        return null
      }
    })

    const results = await Promise.allSettled(nftPromises)
    const nfts = results
      .filter((result): result is PromiseFulfilledResult<any> => result.status === "fulfilled" && result.value !== null)
      .map((result) => result.value)

    console.log(`[v0] Contract fetch success:`, nfts.length)
    return nfts
  } catch (error) {
    console.log(`[v0] Contract fetch failed:`, error)
    return []
  }
}

export function NFTGallery() {
  const account = useActiveAccount()
  const [allNfts, setAllNfts] = useState<{ [key: string]: any[] }>({})
  const [selectedCollection, setSelectedCollection] = useState<string>("MEMEXCORP")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [sortBy, setSortBy] = useState("tokenId")

  const fetchAllCollections = async () => {
    try {
      console.log(`[v0] Starting NFT fetch for all collections`)
      setLoading(true)
      setError(null)

      const collectionData: { [key: string]: any[] } = {}

      // Fetch each collection
      for (const [key, collection] of Object.entries(COLLECTIONS)) {
        console.log(`[v0] Fetching ${collection.name}...`)

        let nftData: any[] = []

        console.log(`[v0] Skipping contract fetch due to rate limits, using API fallbacks for ${collection.name}`)
        const [openSeaNFTs, raribleNFTs] = await Promise.allSettled([
          fetchFromOpenSea(collection.address),
          fetchFromRarible(collection.address),
        ])

        if (raribleNFTs.status === "fulfilled" && raribleNFTs.value.length > 0) {
          console.log(`[v0] Using Rarible data for ${collection.name}`)
          nftData = raribleNFTs.value
        } else if (openSeaNFTs.status === "fulfilled" && openSeaNFTs.value.length > 0) {
          console.log(`[v0] Using OpenSea data for ${collection.name}`)
          nftData = openSeaNFTs.value
        }

        collectionData[key] = nftData
        console.log(`[v0] ${collection.name} NFT count:`, nftData.length)
      }

      setAllNfts(collectionData)
      console.log(`[v0] All collections loaded`)
    } catch (error) {
      console.error(`[v0] Complete NFT fetch failure:`, error)
      setError(error instanceof Error ? error.message : "Failed to load NFTs")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAllCollections()
  }, [])

  const currentNfts = allNfts[selectedCollection] || []
  const filteredNfts = currentNfts
    .filter(
      (nft) => nft.name.toLowerCase().includes(searchTerm.toLowerCase()) || nft.tokenId.toString().includes(searchTerm),
    )
    .sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.name.localeCompare(b.name)
        case "tokenId":
          return Number.parseInt(a.tokenId) - Number.parseInt(b.tokenId)
        default:
          return 0
      }
    })

  const currentCollection = COLLECTIONS[selectedCollection as keyof typeof COLLECTIONS]

  if (loading) {
    return (
      <section className="py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {Array.from({ length: 20 }).map((_, i) => (
              <Card key={i} className="nft-card-hover">
                <CardContent className="p-0">
                  <div className="aspect-square bg-muted shimmer rounded-t-lg"></div>
                  <div className="p-4 space-y-2">
                    <div className="h-4 bg-muted shimmer rounded"></div>
                    <div className="h-3 bg-muted shimmer rounded w-2/3"></div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <section className="py-8 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-8">
            <h3 className="text-lg font-semibold text-destructive mb-2">Failed to Load NFTs</h3>
            <p className="text-muted-foreground mb-4">{error}</p>
            <Button onClick={fetchAllCollections} variant="outline">
              Try Again
            </Button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 space-y-6">
          <div className="flex flex-wrap gap-2">
            {Object.entries(COLLECTIONS).map(([key, collection]) => (
              <Button
                key={key}
                variant={selectedCollection === key ? "default" : "outline"}
                onClick={() => setSelectedCollection(key)}
                className="flex items-center gap-2"
              >
                {collection.name}
                <Badge variant="secondary" className="ml-1">
                  {allNfts[key]?.length || 0}
                </Badge>
              </Button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-foreground">{currentCollection?.name}</h2>
              <p className="text-muted-foreground">{currentCollection?.description}</p>
              <p className="text-sm text-muted-foreground mt-1">
                {filteredNfts.length} of {currentNfts.length} NFTs • Contract: {currentCollection?.address}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search NFTs..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-48"
                />
              </div>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-32">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="tokenId">Token ID</SelectItem>
                  <SelectItem value="name">Name</SelectItem>
                </SelectContent>
              </Select>
              <Badge variant="outline">{currentNfts[0]?.source || "API"}</Badge>
              <Button variant="outline" size="sm" onClick={fetchAllCollections}>
                Refresh
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {filteredNfts.map((nft) => {
            const hasVideo = nft.animation_url && isVideoUrl(nft.animation_url)
            const mediaUrl = hasVideo ? nft.animation_url : nft.image

            return (
              <Card key={nft.id} className="nft-card-hover animate-fade-in-up group">
                <CardContent className="p-0">
                  <div className="aspect-square relative overflow-hidden rounded-t-lg bg-muted">
                    {hasVideo ? (
                      <div className="relative w-full h-full">
                        <video
                          src={mediaUrl}
                          className="w-full h-full object-cover"
                          muted
                          loop
                          playsInline
                          onMouseEnter={(e) => e.currentTarget.play()}
                          onMouseLeave={(e) => e.currentTarget.pause()}
                        />
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20">
                          <Play className="w-8 h-8 text-white" />
                        </div>
                      </div>
                    ) : (
                      <img
                        src={mediaUrl || "/placeholder.svg?height=400&width=400&query=NFT placeholder"}
                        alt={nft.name}
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                        loading="lazy"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement
                          if (!target.src.includes("placeholder")) {
                            target.src = "/nft-placeholder.png"
                          }
                        }}
                      />
                    )}
                    <div className="absolute top-2 right-2 flex gap-1">
                      <Button
                        size="sm"
                        variant="secondary"
                        className="w-8 h-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Heart className="w-3 h-3" />
                      </Button>
                      <Button
                        size="sm"
                        variant="secondary"
                        className="w-8 h-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Share2 className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                  <div className="p-4 space-y-3">
                    <div>
                      <h3 className="font-semibold text-foreground truncate">{nft.name}</h3>
                      <p className="text-sm text-muted-foreground">#{nft.tokenId}</p>
                    </div>
                    {nft.description && <p className="text-xs text-muted-foreground line-clamp-2">{nft.description}</p>}
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs text-muted-foreground">Status</p>
                        <p className="font-semibold text-sm">Minted</p>
                      </div>
                      {nft.permalink && (
                        <Button size="sm" variant="outline" asChild>
                          <a href={nft.permalink} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Empty State */}
        {filteredNfts.length === 0 && !loading && (
          <div className="text-center py-12">
            <h3 className="text-lg font-semibold mb-2">{searchTerm ? "No NFTs Match Your Search" : "No NFTs Found"}</h3>
            <p className="text-muted-foreground mb-4">
              {searchTerm
                ? `No NFTs found matching "${searchTerm}" in ${currentCollection?.name}`
                : `No NFTs could be loaded for ${currentCollection?.name}`}
            </p>
            {searchTerm ? (
              <Button onClick={() => setSearchTerm("")} variant="outline">
                Clear Search
              </Button>
            ) : (
              <Button onClick={fetchAllCollections} variant="outline">
                Try Again
              </Button>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
