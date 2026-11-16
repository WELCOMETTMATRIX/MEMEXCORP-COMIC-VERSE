// @ts-nocheck
import Link from "@/lib/next-shims/link"
import { ChevronLeftIcon } from "lucide-react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"

export default function NftMarketsPage() {
  const nftMarkets = [
    {
      name: "Sequence Market",
      link: "https://splendid-alpaca-39991.sequence.market/market/137/0xa41992ad661e48c06931493e94f25816c3f1b4dd/items",
      type: "webview",
    },
    {
      name: "Rarible (Polygon)",
      link: "https://rarible.com/collection/polygon/0xa41992ad661e48c06931493e94f25816c3f1b4dd/",
      type: "webview",
    },
    {
      name: "Rarible X (memexcorp.x)",
      link: "https://memexcorp.x.rarible.com/",
      type: "webview",
    },
    {
      name: "Magic Eden",
      link: "https://magiceden.us/collections/polygon/memexcorp",
      type: "webview",
    },
    {
      name: "OpenSea",
      link: "https://opensea.io/collection/memexcorp",
      type: "link",
      fallbackMessage: "Preview Unavailable",
    },
    {
      name: "Lootex",
      link: "https://lootex.io/collections/matic:0xa41992ad661e48c06931493e94f25816c3f1b4dd",
      type: "link",
      fallbackMessage: "Preview Unavailable",
    },
    {
      name: "AtomicHub",
      link: "https://atomichub.io/explorer/collection-id/polygon-mainnet/MEMEXCORP_ae850c13-fa59-c765-feb2-9bb73b0ddafe",
      type: "link",
      fallbackMessage: "Preview Unavailable",
    },
    {
      name: "OKX Web3 NFT",
      link: "https://web3.okx.com/es-la/nft/collection/polygon/memexcorp",
      type: "link",
      fallbackMessage: "Preview Unavailable",
    },
  ]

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
        <Link href="/shop/shop" className="flex items-center text-[#ff3333] hover:text-white transition-colors mb-8">
          <ChevronLeftIcon className="w-5 h-5 mr-2" />
          Back to Home
        </Link>

        <h1 className="text-memex-green font-extrabold text-5xl md:text-6xl leading-none tracking-tighter mb-8 text-center">
          🧠 MEMEXCORP NFT Markets
        </h1>
        <p className="text-gray-400 text-center mb-12 max-w-3xl mx-auto">
          Explore MEMEXCORP's NFT collections across various marketplaces.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {nftMarkets.map((market, index) => (
            <Card
              key={index}
              className="border-2 border-memex-green rounded-xl overflow-hidden bg-[#1a1a1a] text-white"
            >
              <CardHeader className="p-0">
                <div className="bg-memex-green text-[#111] p-2 font-bold text-center text-lg">{market.name}</div>
              </CardHeader>
              <CardContent className="p-0">
                {market.type === "webview" ? (
                  <iframe
                    src={market.link}
                    title={`MEMEXCORP ${market.name} Market`}
                    className="w-full h-[500px] border-0"
                    allowFullScreen
                  ></iframe>
                ) : (
                  <div className="flex flex-col h-[500px]">
                    <div className="flex-grow bg-gray-800 flex items-center justify-center text-gray-500 text-xl">
                      {market.fallbackMessage}
                    </div>
                    <Link
                      href={market.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-center py-4 text-lg font-bold bg-memex-green text-[#111] hover:bg-opacity-80 transition-colors"
                    >
                      Visit {market.name} 🔗
                    </Link>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
