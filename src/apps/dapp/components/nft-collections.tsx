// @ts-nocheck

import { useState, useEffect } from "react"
import { useActiveAccount } from "thirdweb/react"
import { createThirdwebClient, getContract } from "thirdweb"
import { polygon } from "thirdweb/chains"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const client = createThirdwebClient({
  clientId: "88cefcee7eddef4c2b78e1e08c5395fd",
})

const collections = [
  {
    name: "MEMEXCORP",
    address: "0xa41992Ad661E48C06931493e94f25816C3f1b4dD",
    description: "The legendary blockchain guardian protocol",
    symbol: "MEMX",
    type: "ERC-1155",
    network: "Polygon",
    status: "ACTIVE",
    icon: "🛡️",
    color: "from-emerald-400 to-emerald-600",
  },
  {
    name: "Space Gems",
    address: "0x45879A7eE8fd364a510ede80418254cC039A2F67",
    description: "Cosmic artifacts with quantum properties",
    symbol: "GEMS",
    type: "ERC-1155",
    network: "Polygon",
    status: "PROTECTED",
    icon: "💎",
    color: "from-purple-400 to-purple-600",
  },
  {
    name: "Evil Doges",
    address: "0x8D78529E297F4BF08e19Ee24Fb81C6659666AFdA",
    description: "Corrupted entities from the dark web",
    symbol: "EVIL",
    type: "ERC-1155",
    network: "Polygon",
    status: "CONTAINED",
    icon: "⚠️",
    color: "from-red-400 to-red-600",
  },
  {
    name: "Dripping Doges",
    address: "0x7Df5F1D15cb16e6544152a09c3Fd94581B5C7c06",
    description: "Liquid-state allies with adaptive code",
    symbol: "DRIP",
    type: "ERC-1155",
    network: "Polygon",
    status: "ALLIED",
    icon: "🌊",
    color: "from-cyan-400 to-cyan-600",
  },
]

const fetchFromOpenSea = async (contractAddress: string) => {
  try {
    console.log(`[v0] Fetching from OpenSea API for ${contractAddress}`)
    const response = await fetch(`https://api.opensea.io/api/v2/collection/${contractAddress}/nfts?limit=20`, {
      headers: {
        "X-API-KEY": "115c9baafd674dcfa3f4c72714f6433a",
        Accept: "application/json",
      },
    })
    if (response.ok) {
      const data = await response.json()
      console.log(`[v0] OpenSea API success for ${contractAddress}:`, data.nfts?.length || 0)
      return data.nfts || []
    } else {
      console.log(`[v0] OpenSea API error:`, response.status, response.statusText)
    }
  } catch (error) {
    console.log(`[v0] OpenSea API fallback failed for ${contractAddress}:`, error)
  }
  return []
}

const fetchFromRarible = async (contractAddress: string) => {
  try {
    console.log(`[v0] Fetching from Rarible API for ${contractAddress}`)
    const response = await fetch(
      `https://api.rarible.org/v0.1/items/byCollection?collection=POLYGON:${contractAddress}&size=20`,
      {
        headers: {
          "X-API-KEY": "28f047b4-714c-4ae6-8bf7-7cfaf4617573",
          Accept: "application/json",
        },
      },
    )
    if (response.ok) {
      const data = await response.json()
      console.log(`[v0] Rarible API success for ${contractAddress}:`, data.items?.length || 0)
      return data.items || []
    } else {
      console.log(`[v0] Rarible API error:`, response.status, response.statusText)
    }
  } catch (error) {
    console.log(`[v0] Rarible API fallback failed for ${contractAddress}:`, error)
  }
  return []
}

const fetchFromPolygonScan = async (contractAddress: string) => {
  try {
    console.log(`[v0] Fetching from PolygonScan API for ${contractAddress}`)
    const response = await fetch(
      `https://api.polygonscan.com/api?module=account&action=tokennfttx&contractaddress=${contractAddress}&page=1&offset=20&sort=desc&apikey=TE9CZGRMXZCBMWSSMWG1ZAZHDT8JDCIXQN`,
    )
    if (response.ok) {
      const data = await response.json()
      if (data.status === "1" && data.result) {
        console.log(`[v0] PolygonScan API success for ${contractAddress}:`, data.result.length)
        return data.result.map((tx: any, index: number) => ({
          id: tx.tokenID || index,
          name: `Token #${tx.tokenID || index}`,
          tokenId: tx.tokenID,
          contractAddress: tx.contractAddress,
          from: tx.from,
          to: tx.to,
          source: "polygonscan",
        }))
      }
    } else {
      console.log(`[v0] PolygonScan API error:`, response.status, response.statusText)
    }
  } catch (error) {
    console.log(`[v0] PolygonScan API fallback failed for ${contractAddress}:`, error)
  }
  return []
}

export function NFTCollections() {
  const account = useActiveAccount()
  const [nfts, setNfts] = useState<any>({})
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<any>({})

  const fetchNFTs = async (contractAddress: string) => {
    try {
      console.log(`[v0] Attempting to fetch NFTs for ${contractAddress}`)

      const contract = getContract({
        client,
        chain: polygon,
        address: contractAddress,
      })

      try {
        const { getNFTs } = await import("thirdweb/extensions/erc1155")
        const nftData = await getNFTs({
          contract,
          start: 0,
          count: 20,
        })
        console.log(`[v0] ThirdWeb ERC1155 success for ${contractAddress}:`, nftData.length)
        return nftData
      } catch (thirdwebError) {
        console.log(`[v0] ThirdWeb ERC1155 failed, trying API fallbacks:`, thirdwebError)

        const [openSeaNFTs, raribleNFTs, polygonScanNFTs] = await Promise.allSettled([
          fetchFromOpenSea(contractAddress),
          fetchFromRarible(contractAddress),
          fetchFromPolygonScan(contractAddress),
        ])

        if (openSeaNFTs.status === "fulfilled" && openSeaNFTs.value.length > 0) {
          console.log(`[v0] Using OpenSea data for ${contractAddress}`)
          return openSeaNFTs.value
        }

        if (raribleNFTs.status === "fulfilled" && raribleNFTs.value.length > 0) {
          console.log(`[v0] Using Rarible data for ${contractAddress}`)
          return raribleNFTs.value
        }

        if (polygonScanNFTs.status === "fulfilled" && polygonScanNFTs.value.length > 0) {
          console.log(`[v0] Using PolygonScan data for ${contractAddress}`)
          return polygonScanNFTs.value
        }

        console.log(`[v0] All APIs failed for ${contractAddress}, returning empty array`)
        throw new Error("All NFT APIs failed to fetch data")
      }
    } catch (error) {
      console.error(`[v0] Complete failure for ${contractAddress}:`, error)
      setErrors((prev) => ({ ...prev, [contractAddress]: error.message }))
      return []
    }
  }

  const loadAllNFTs = async () => {
    setLoading(true)
    setErrors({})
    const nftData: any = {}

    for (const collection of collections) {
      nftData[collection.address] = await fetchNFTs(collection.address)
    }

    setNfts(nftData)
    setLoading(false)
  }

  useEffect(() => {
    loadAllNFTs()
  }, [])

  return (
    <section className="py-20 px-4 relative">
      <div className="matrix-bg">
        <div className="absolute inset-0 opacity-10">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="absolute text-emerald-400 text-xs font-mono matrix-rain"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${3 + Math.random() * 2}s`,
              }}
            >
              {Array.from({ length: 20 }).map((_, j) => (
                <div key={j}>{Math.random() > 0.5 ? "1" : "0"}</div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="terminal-window p-6 mb-12">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
            <span className="text-muted-foreground text-sm ml-2">memexcorp@blockchain:~/collections$</span>
          </div>
          <h2 className="text-4xl font-bold text-emerald-400 font-mono terminal-cursor">NFT_COLLECTIONS.exe</h2>
          <p className="text-muted-foreground mt-2 font-mono">
            {"&gt;"} Scanning blockchain for MEMEXCORP protocol assets...
          </p>
          <div className="mt-4 flex gap-4 text-xs font-mono">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
              <span className="text-emerald-400">OpenSea API</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
              <span className="text-emerald-400">Rarible API</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
              <span className="text-emerald-400">PolygonScan API</span>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {collections.map((collection) => (
            <Card
              key={collection.address}
              className="terminal-window neon-glow hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            >
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="text-2xl">{collection.icon}</div>
                  <Badge variant={collection.status === "ACTIVE" ? "default" : "secondary"} className="text-xs">
                    {collection.status}
                  </Badge>
                </div>
                <CardTitle className="text-emerald-400 font-mono">{collection.name}</CardTitle>
                <CardDescription className="text-xs font-mono">
                  {collection.symbol} • {collection.type} • {collection.network}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">{collection.description}</p>

                <div className="bg-muted/50 p-2 rounded text-xs font-mono break-all">{collection.address}</div>

                <div className="flex items-center justify-between">
                  {loading ? (
                    <div className="flex items-center gap-2 text-emerald-400">
                      <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                      <span className="text-xs font-mono">SCANNING...</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                      <span className="text-emerald-400 font-mono text-sm">
                        {nfts[collection.address]?.length || 0} TOKENS
                      </span>
                    </div>
                  )}
                </div>

                {errors[collection.address] && (
                  <div className="text-red-400 text-xs font-mono bg-red-500/10 p-2 rounded">
                    ERROR: {errors[collection.address]}
                  </div>
                )}

                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 font-mono text-xs bg-transparent"
                    onClick={() => window.open(`https://opensea.io/collection/polygon/${collection.address}`, "_blank")}
                  >
                    OPENSEA
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 font-mono text-xs bg-transparent"
                    onClick={() =>
                      window.open(`https://rarible.com/collection/polygon/${collection.address}/items`, "_blank")
                    }
                  >
                    RARIBLE
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {account && (
          <div className="mt-12 terminal-window p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse"></div>
                <span className="text-emerald-400 font-mono">WALLET_CONNECTED</span>
              </div>
              <Badge variant="outline" className="font-mono">
                {account.address.slice(0, 6)}...{account.address.slice(-4)}
              </Badge>
            </div>

            <Button
              onClick={loadAllNFTs}
              disabled={loading}
              className="w-full font-mono"
              variant={loading ? "secondary" : "default"}
            >
              {loading ? "⟳ REFRESHING_COLLECTIONS..." : "⟳ REFRESH_ALL_COLLECTIONS"}
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}
