// @ts-nocheck

import { useEffect, useState } from "react"
import { NftCard } from "@/apps/store/components/nft-card"
import Link from "@/lib/next-shims/link"
import { useRouter } from "@/lib/next-shims/navigation"
import { ChevronLeftIcon } from "lucide-react"

// Helper function to parse OpenSea item URLs
const parseOpenSeaUrl = (url: string) => {
  const parts = url.split("/")
  // Example URL structure: https://opensea.io/assets/{chain}/{contractAddress}/{tokenId}
  // Or: https://opensea.io/item/{chain}/{contractAddress}/{tokenId}
  // We need to find the chain, contractAddress, and tokenId
  let chainIndex = -1
  if (parts.includes("assets")) {
    chainIndex = parts.indexOf("assets") + 1
  } else if (parts.includes("item")) {
    chainIndex = parts.indexOf("item") + 1
  }

  if (chainIndex > 0 && parts.length > chainIndex + 2) {
    const chain = parts[chainIndex]
    const contractAddress = parts[chainIndex + 1]
    const tokenId = parts[chainIndex + 2]
    return { chain, contractAddress, tokenId }
  }
  return null
}

export default function NftDiscountsPage() {
  const router = useRouter()
  const [nfts, setNfts] = useState<{ collection: string; slug?: string; data: any[] }[]>([])
  const [loadingNfts, setLoadingNfts] = useState(true)

  // Polygon collections (fetch all NFTs from these contracts)
  const polygonCollections = [
    { name: "MEMEXCORP", contractAddress: "0xa41992ad661e48c06931493e94f25816c3f1b4dd", chain: "polygon" },
    { name: "EVILDOGES", contractAddress: "0x8d78529e297f4bf08e19ee24fb81c6659666afda", chain: "polygon" },
    { name: "DRIPPINGDOGES", contractAddress: "0x7df5f1d15cb16e6544152a09c3fd94581b5c7c06", chain: "polygon" },
    { name: "SPACEGEMS", contractAddress: "0x45879a7ee8fd364a510ede80418254cc039a2f67", chain: "polygon" },
  ]

  // Specific individual NFTs (parse from provided URLs)
  const individualNftUrls = [
    "https://opensea.io/item/ethereum/0x495f947276749ce646f68ac8c248420045cb7b5e/43623865844705828108714916222055076404597289653878477427013925235797409136830",
    "https://opensea.io/item/ethereum/0x495f947276749ce646f68ac8c248420045cb7b5e/43623865844705828108714916222055076404597289653878477427013925234697897509014",
    "https://opensea.io/item/matic/0x2953399124f0cbb46d2cbacd8a89cf0599974963/43623865844705828108714916222055076404597289653878477427013925241294967275580",
    "https://opensea.io/item/ethereum/0x495f947276749ce646f68ac8c248420045cb7b5e/43623865844705828108714916222055076404597289653878477427013925231399362626036",
    "https://opensea.io/item/ethereum/0x495f947276749ce646f68ac8c248420045cb7b5e/43623865844705828108714916222055076404597289653878477427013925237996432392292",
    "https://opensea.io/item/ethereum/0x495f947276749ce646f68ac8c248420045cb7b5e/43623865844705828108714916222055076404597289653878477427013925236896920764516",
    "https://opensea.io/item/matic/0x2953399124f0cbb46d2cbacd8a89cf0599974963/43623865844705828108714916222055076404597289653878477427013925244593502159048",
    "https://opensea.io/item/matic/0x2953399124f0cbb46d2cbacd8a89cf0599974963/43623865844705828108714916222055076404597289653878477427013925247892037043176",
    "https://opensea.io/item/matic/0x2953399124f0cbb46d2cbacd8a89cf0599974963/43623865844705828108714916222055076404597289653878477427013925250091060297858",
    "https://opensea.io/item/ethereum/0x495f947276749ce646f68ac8c248420045cb7b5e/43623865844705828108714916222055076404597289653878477427013925233598385881388",
    "https://opensea.io/item/matic/0x2953399124f0cbb46d2cbacd8a89cf0599974963/43623865844705828108714916222055076404597289653878477427013925253389595181256",
    "https://opensea.io/item/ethereum/0x495f947276749ce646f68ac8c248420045cb7b5e/43623865844705828108714916222055076404597289653878477427013925229200339370384",
    "https://opensea.io/item/matic/0x2953399124f0cbb46d2cbacd8a89cf0599974963/43623865844705828108714916222055076404597289653878477427013925255588618436708",
    "https://opensea.io/item/matic/0x2953399124f0cbb46d2cbacd8a89cf0599974963/43623865844705828108714916222055076404597289653878477427013925246792525414500",
    "https://opensea.io/item/matic/0x2953399124f0cbb46d2cbacd8a89cf0599974963/43623865844705828108714916222055076404597289653878477427013925256688130064484",
    "https://opensea.io/item/matic/0x2953399124f0cbb46d2cbacd8a89cf0599974963/43623865844705828108714916222055076404597289653878477427013925254489106808932",
    "https://opensea.io/item/matic/0x2953399124f0cbb46d2cbacd8a89cf0599974963/43623865844705828108714916222055076404597289653878477427013925231399362625636",
    "https://opensea.io/item/matic/0x2953399124f0cbb46d2cbacd8a89cf0599974963/43623865844705828108714916222055076404597289653878477427013925252290083553379",
    "https://opensea.io/item/ethereum/0x495f947276749ce646f68ac8c248420045cb7b5e/43623865844705828108714916222055076404597289653878477427013925232498874253512",
    "https://opensea.io/item/matic/0x2953399124f0cbb46d2cbacd8a89cf0599974963/43623865844705828108714916222055076404597289653878477427013925245693013786724",
    "https://opensea.io/item/matic/0x2953399124f0cbb46d2cbacd8a89cf0599974963/43623865844705828108714916222055076404597289653878477427013925248991548670052",
    "https://opensea.io/item/ethereum/0x495f947276749ce646f68ac8c248420045cb7b5e/43623865844705828108714916222055076404597289653878477427013925230299850998360",
    "https://opensea.io/item/matic/0x2953399124f0cbb46d2cbacd8a89cf0599974963/43623865844705828108714916222055076404597289653878477427013925251190571925604",
    "https://opensea.io/item/ethereum/0x495f947276749ce646f68ac8c248420045cb7b5e/43623865844705828108714916222055076404597289653878477427013925228100827742308",
  ]
    .map((url) => parseOpenSeaUrl(url))
    .filter(Boolean) as { chain: string; contractAddress: string; tokenId: string }[]

  useEffect(() => {
    const fetchNfts = async () => {
      const fetchedNfts: { collection: string; slug?: string; data: any[] }[] = []
      const allFetchedIndividualNfts: any[] = []

      // Fetch NFTs from Polygon collections by contract address
      for (const { name, contractAddress, chain } of polygonCollections) {
        try {
          const response = await fetch(
            `/api/opensea/nfts?contractOnlyAddress=${contractAddress}&chainForContract=${chain}&limit=50`,
          )
          if (!response.ok) {
            const errorData = await response.json()
            throw new Error(errorData.error || `HTTP error! status: ${response.status}`)
          }
          const data = await response.json()
          fetchedNfts.push({ collection: name, data: data.nfts || [] })
        } catch (error: any) {
          console.error(`Failed to fetch NFTs for ${name} (contract: ${contractAddress}):`, error.message)
          fetchedNfts.push({ collection: name, data: [] })
        }
      }

      // Fetch specific individual NFTs
      for (const { chain, contractAddress, tokenId } of individualNftUrls) {
        try {
          const response = await fetch(
            `/api/opensea/nfts?chain=${chain}&contractAddress=${contractAddress}&tokenId=${tokenId}`,
          )
          if (!response.ok) {
            const errorData = await response.json()
            throw new Error(errorData.error || `HTTP error! status: ${response.status}`)
          }
          const data = await response.json()
          if (data.nfts && data.nfts.length > 0) {
            allFetchedIndividualNfts.push(data.nfts[0]) // The API returns an array even for single NFT fetch
          }
        } catch (error: any) {
          console.error(`Failed to fetch individual NFT ${chain}/${contractAddress}/${tokenId}:`, error.message)
        }
      }

      // Add individual NFTs as a separate "collection" or group them
      if (allFetchedIndividualNfts.length > 0) {
        fetchedNfts.push({ collection: "Specific Ethereum & Polygon NFTs", data: allFetchedIndividualNfts })
      }

      setNfts(fetchedNfts)
      setLoadingNfts(false)
    }
    fetchNfts()
  }, [])

  return (
    <div className="min-h-screen bg-[#121212] relative overflow-hidden text-white py-12 px-8">
      {/* Red glow border effect */}
      <div className="absolute inset-0 border-[1px] border-[#cc0000] shadow-[0_0_10px_#cc0000] m-8 pointer-events-none"></div>

      {/* Corner brackets */}
      <div className="absolute top-6 left-6 w-12 h-12 border-t-2 border-l-2 border-[#cc0000] shadow-[0_0_3px_#cc0000] pointer-events-none"></div>
      <div className="absolute top-6 right-6 w-12 h-12 border-t-2 border-r-2 border-[#cc0000] shadow-[0_0_3px_#cc0000] pointer-events-none"></div>
      <div className="absolute bottom-6 left-6 w-12 h-12 border-b-2 border-l-2 border-[#cc0000] shadow-[0_0_3px_#cc0000] pointer-events-none"></div>
      <div className="absolute bottom-6 right-6 w-12 h-12 border-b-2 border-r-2 border-[#cc0000] shadow-[0_0_3px_#cc0000] pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <button
          onClick={() => router.back()}
          className="flex items-center text-[#ff3333] hover:text-white transition-colors mb-8"
        >
          <ChevronLeftIcon className="w-5 h-5 mr-2" />
          Back
        </button>

        <h1 className="text-[#ff3333] font-extrabold text-5xl md:text-6xl leading-none tracking-tighter mb-8 text-center">
          NFT Holder Discounts & Benefits
        </h1>
        <p className="text-gray-400 text-center mb-12 max-w-3xl mx-auto">
          Holders of MEMEXCORP, EVILDOGES, DRIPPINGDOGES, and SPACEGEMS NFTs, as well as specific Ethereum and Polygon
          NFTs, will soon unlock exclusive discounts and special perks in our upcoming Shopify store reopening. Stay
          tuned for more details on how your digital assets will enhance your shopping experience!
        </p>

        {loadingNfts ? (
          <div className="text-gray-400 text-center text-lg">Loading NFT collections...</div>
        ) : nfts.length > 0 ? (
          nfts.map((collection, index) => (
            <section key={index} className="mb-12">
              <h2 className="text-[#ff3333] text-3xl font-bold mb-6 border-b-2 border-[#cc0000] pb-2">
                {collection.name} ({collection.data.length} NFTs loaded)
              </h2>
              {collection.data.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                  {collection.data.map((nft: any) => (
                    <NftCard key={nft.identifier} nft={nft} />
                  ))}
                </div>
              ) : (
                <p className="text-gray-400">
                  No NFTs found for this collection. Please ensure your OpenSea API key is set and the collection slug
                  or individual NFT details are correct and accessible.
                </p>
              )}
              {/* Only show "VIEW ALL" link if it's a collection with a known slug or a contract address that can be linked */}
              {collection.slug && (
                <div className="text-center mt-8">
                  <Link
                    href={`https://opensea.io/collection/${collection.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2 border border-[#cc0000] text-[#ff3333] font-bold hover:bg-[#cc0000] hover:bg-opacity-10 transition-all relative group overflow-hidden"
                    style={{
                      clipPath: "polygon(10% 0, 90% 0, 100% 100%, 0% 100%)",
                    }}
                  >
                    <span className="relative z-10">VIEW ALL {collection.name} NFTS ON OPENSEA</span>
                    <span className="absolute inset-0 bg-[#cc0000] opacity-0 group-hover:opacity-10 transition-opacity"></span>
                  </Link>
                </div>
              )}
              {/* Optionally add a link for contract-based collections if a direct OpenSea contract page exists */}
              {!collection.slug && collection.data.length > 0 && collection.data[0]?.contract && (
                <div className="text-center mt-8">
                  <Link
                    href={`https://opensea.io/assets/${collection.data[0].chain}/${collection.data[0].contract}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2 border border-[#cc0000] text-[#ff3333] font-bold hover:bg-[#cc0000] hover:bg-opacity-10 transition-all relative group overflow-hidden"
                    style={{
                      clipPath: "polygon(10% 0, 90% 0, 100% 100%, 0% 100%)",
                    }}
                  >
                    <span className="relative z-10">VIEW ALL {collection.name} NFTS ON OPENSEA</span>
                    <span className="absolute inset-0 bg-[#cc0000] opacity-0 group-hover:opacity-10 transition-opacity"></span>
                  </Link>
                </div>
              )}
            </section>
          ))
        ) : (
          <div className="text-red-500 text-center text-lg font-bold">
            Failed to load NFT collections. Please ensure your OpenSea API key is set and collection slugs/individual
            NFT details are correct.
          </div>
        )}
        <p className="text-gray-500 text-xs text-center mt-12">
          *Discount logic and NFT ownership verification will be implemented upon Shopify store reopening.
        </p>
      </div>
    </div>
  )
}
