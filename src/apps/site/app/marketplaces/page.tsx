// @ts-nocheck
import { Navigation } from "@/apps/site/components/navigation"
import { VideoBackground } from "@/apps/site/components/video-background"

const marketplaces = [
  {
    name: "OpenSea",
    url: "https://opensea.io/collection/memexcorp",
    description: "The world's largest NFT marketplace",
    color: "from-blue-600 to-blue-800",
  },
  {
    name: "Rarible",
    url: "https://rarible.com/polygon/collections/0xa41992ad661e48c06931493e94f25816c3f1b4dd",
    description: "Community-owned NFT marketplace",
    color: "from-yellow-600 to-yellow-800",
  },
  {
    name: "Rarible OG Store",
    url: "https://og.rarible.com/collection/polygon/0xa41992ad661e48c06931493e94f25816c3f1b4dd/items",
    description: "MEMEXCORP original Rarible store",
    color: "from-yellow-500 to-orange-700",
  },
  {
    name: "Magic Eden",
    url: "https://magiceden.us/collections/polygon/0xa41992ad661e48c06931493e94f25816c3f1b4dd",
    description: "Leading multi-chain NFT platform",
    color: "from-purple-600 to-purple-800",
  },
  {
    name: "OKX",
    url: "https://web3.okx.com/es-la/nft/collection/polygon/memexcorp",
    description: "Web3 ecosystem and NFT marketplace",
    color: "from-gray-600 to-gray-800",
  },
  {
    name: "Loot.ex",
    url: "https://lootex.io/collections/matic:0xa41992ad661e48c06931493e94f25816c3f1b4dd",
    description: "NFT trading platform",
    color: "from-indigo-600 to-indigo-800",
  },
  {
    name: "Alpaca Beta",
    url: "https://splendid-alpaca-39991.sequence.market/",
    description: "MEMEXCORP Alpaca Beta collection",
    color: "from-green-600 to-green-800",
  },
  {
    name: "Evil Doges Collab",
    url: "https://evildoges.x.rarible.com/",
    description: "Collaboration with Evil Doges",
    color: "from-red-600 to-red-800",
  },
  {
    name: "MEMEXCORP Gold OG",
    url: "https://memexcorp.x.rarible.com/",
    description: "Gold OG Store on Rarible",
    color: "from-amber-600 to-amber-800",
  },
  {
    name: "PolygonScan",
    url: "https://polygonscan.com/address/0xa41992ad661e48c06931493e94f25816c3f1b4dd",
    description: "Verify our smart contract",
    color: "from-orange-600 to-orange-800",
  },
]

export default function MarketplacesPage() {
  return (
    <div className="relative min-h-screen">
      <VideoBackground />

      <Navigation />

      <main className="relative z-10 max-w-7xl mx-auto px-4 py-24 text-white">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 text-center animate-fadeInUp">
          NFT Marketplaces
        </h1>
        <p
          className="text-lg sm:text-xl text-center text-gray-300 mb-12 animate-fadeInUp"
          style={{ animationDelay: "0.1s" }}
        >
          MEMEXCORP NFTs are available across multiple leading marketplaces worldwide
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-12">
          {marketplaces.map((marketplace, index) => (
            <a
              key={marketplace.name}
              href={marketplace.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group animate-fadeInUp"
              style={{ animationDelay: `${0.2 + index * 0.05}s` }}
            >
              <div className="p-6 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-orange-400/50 transition-all transform hover:scale-105 active:scale-95 hover:shadow-2xl hover:shadow-orange-500/20 h-full">
                <h3 className="text-xl sm:text-2xl font-bold mb-2">{marketplace.name}</h3>
                <p className="text-white/70 text-sm sm:text-base mb-4">{marketplace.description}</p>
                <div className="flex items-center text-sm font-bold text-orange-400 group-hover:text-orange-300">
                  Visit Marketplace →
                </div>
              </div>
            </a>
          ))}
        </div>

        <div
          className="p-6 sm:p-8 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 animate-fadeInUp"
          style={{ animationDelay: "0.8s" }}
        >
          <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-orange-400">Smart Contract Address</h2>
          <p className="text-gray-300 mb-4 text-sm sm:text-base">
            Verify our NFT collection on the Polygon blockchain:
          </p>
          <div className="bg-black/50 p-4 rounded-2xl border border-orange-500/20">
            <p className="font-mono text-xs sm:text-sm text-orange-300 break-all">
              0xa41992ad661e48c06931493e94f25816c3f1b4dd
            </p>
          </div>
          <div className="mt-4">
            <a
              href="https://polygonscan.com/address/0xa41992ad661e48c06931493e94f25816c3f1b4dd"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-4 rounded-2xl bg-purple-500/20 backdrop-blur-xl border border-purple-400/30 hover:bg-purple-500/30 hover:border-purple-400/50 text-white font-bold transition-all transform hover:scale-105 active:scale-95 shadow-xl"
            >
              View on PolygonScan
            </a>
          </div>
        </div>
      </main>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  )
}
