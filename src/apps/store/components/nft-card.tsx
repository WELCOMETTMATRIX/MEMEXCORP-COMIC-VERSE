// @ts-nocheck
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Image from "@/lib/next-shims/image"
import Link from "@/lib/next-shims/link"

interface NftCardProps {
  nft: {
    identifier: string
    collection: string
    contract: string
    token_standard: string
    name: string
    description: string
    image_url: string
    metadata_url: string
    opensea_url: string
    updated_at: string
    is_disabled: boolean
    is_nsfw: boolean
    animation_url: string | null
    creator: string
    traits: {
      trait_type: string
      value: string
      display_type: string | null
      max_value: number | null
      order: number | null
    }[]
    owners: { address: string; quantity: number }[]
    rarity: { strategy_id: string; strategy_version: string; rank: number; score: number; calculated_at: string }
    royalty: {
      source: string
      total_creator_fee_basis_points: number
      recipients: { address: string; percentage: number }[]
    }
    chain: string
    top_bid: string | null
    top_bid_usd: string | null
    floor_price: string | null
    floor_price_usd: string | null
  }
}

export function NftCard({ nft }: NftCardProps) {
  return (
    <Card className="bg-[#1a1a1a] border border-[#cc0000] shadow-[0_0_8px_#cc0000] text-white flex flex-col h-full">
      <CardHeader className="p-0">
        <div className="relative w-full h-64">
          {nft.image_url ? (
            <Image
              src={nft.image_url || "/placeholder.svg"}
              alt={nft.name || "NFT Image"}
              layout="fill"
              objectFit="cover"
              className="rounded-t-lg"
            />
          ) : (
            <div className="w-full h-full bg-gray-800 flex items-center justify-center rounded-t-lg">
              <span className="text-gray-500">No Image</span>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent className="p-4 flex flex-col flex-grow">
        <CardTitle className="text-[#ff3333] text-xl font-bold mb-2 truncate">
          {nft.name || `NFT #${nft.identifier}`}
        </CardTitle>
        <CardDescription className="text-gray-400 text-sm mb-4 line-clamp-3 flex-grow">
          {nft.description || "No description available."}
        </CardDescription>
        <div className="mt-auto">
          <p className="text-gray-300 text-xs mb-2">Collection: {nft.collection}</p>
          <p className="text-gray-300 text-xs mb-2">Chain: {nft.chain}</p>
          <Link
            href={nft.opensea_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-4 py-2 border border-[#ff3333] text-[#ff3333] font-bold hover:bg-[#ff3333] hover:text-black transition-colors relative group overflow-hidden text-sm"
            style={{
              clipPath: "polygon(10% 0, 90% 0, 100% 100%, 0% 100%)",
            }}
          >
            <span className="relative z-10">VIEW ON OPENSEA</span>
            <span className="absolute inset-0 bg-[#ff3333] opacity-0 group-hover:opacity-10 transition-opacity"></span>
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
