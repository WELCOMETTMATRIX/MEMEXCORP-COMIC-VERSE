// @ts-nocheck

import { useState, useEffect } from "react"
import Image from "@/lib/next-shims/image"
import { Navigation } from "@/apps/site/components/navigation"
import { VideoBackground } from "@/apps/site/components/video-background"

interface NFT {
  identifier: string
  name: string
  image_url: string
  collection: string
  floor_price?: number
}

export default function CollectionPage() {
  const [nfts, setNfts] = useState<NFT[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchNFTs()
  }, [])

  const fetchNFTs = async () => {
    try {
      setLoading(true)

      // Fetch from OpenSea API
      const response = await fetch("/api/opensea")

      if (!response.ok) {
        throw new Error("Failed to fetch NFTs")
      }

      const data = await response.json()
      setNfts(data.nfts || [])
      setError(null)
    } catch (err) {
      console.error("Error fetching NFTs:", err)
      setError("Failed to load NFTs. Please try again later.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="relative min-h-screen">
      <VideoBackground />

      <Navigation />

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-24">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4">MEMEXCORP COLLECTION</h1>
          <p className="text-lg sm:text-xl text-gray-300 mb-6">
            NFTs across 20+ Metaverses | Contract: 0xa41992ad661e48c06931493e94f25816c3f1b4dd
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <a
              href="https://polygonscan.com/address/0xa41992ad661e48c06931493e94f25816c3f1b4dd"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-2xl bg-purple-500/20 backdrop-blur-xl border border-purple-400/30 hover:bg-purple-500/30 hover:border-purple-400/50 text-white font-bold transition-all transform hover:scale-105 active:scale-95 shadow-xl"
            >
              View on PolygonScan
            </a>
            <a
              href="https://opensea.io/collection/memexcorp"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-2xl bg-blue-500/20 backdrop-blur-xl border border-blue-400/30 hover:bg-blue-500/30 hover:border-blue-400/50 text-white font-bold transition-all transform hover:scale-105 active:scale-95 shadow-xl"
            >
              View on OpenSea
            </a>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-16 h-16 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="text-white text-xl">Loading NFTs...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-500/20 border border-red-500 rounded-lg p-6 text-center">
            <p className="text-white text-lg">{error}</p>
            <button
              onClick={fetchNFTs}
              className="mt-4 px-6 py-2 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg transition-colors"
            >
              Retry
            </button>
          </div>
        )}

        {!loading && !error && nfts.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {nfts.map((nft) => (
              <div
                key={nft.identifier}
                className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 overflow-hidden hover:border-orange-400/50 transition-all transform hover:scale-105 hover:shadow-2xl hover:shadow-orange-500/20"
              >
                <div className="relative w-full aspect-square">
                  <Image
                    src={nft.image_url || "/placeholder.svg?height=400&width=400"}
                    alt={nft.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-white font-bold text-lg mb-2 truncate">{nft.name}</h3>
                  <p className="text-gray-400 text-sm mb-3">#{nft.identifier}</p>
                  {nft.floor_price && (
                    <div className="flex items-center justify-between">
                      <span className="text-gray-300 text-sm">Floor Price</span>
                      <span className="text-orange-400 font-bold">{nft.floor_price} ETH</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && nfts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-white text-xl">No NFTs found</p>
          </div>
        )}
      </div>
    </div>
  )
}
