// @ts-nocheck

const marketplaces = [
  {
    name: "Rarible MEMEXCORP",
    url: "https://memexcorp.x.rarible.com/",
    description: "Official MEMEXCORP on Rarible! 🎨",
    icon: "🎭",
  },
  {
    name: "Magic Eden",
    url: "https://magiceden.us/collections/polygon/memexcorp",
    description: "MEMEXCORP on Magic Eden! ✨",
    icon: "🪄",
  },
  {
    name: "AtomicHub",
    url: "https://atomichub.io/explorer/collection-id/polygon-mainnet/MEMEXCORP_ae850c13-fa59-c765-feb2-9bb73b0ddafe",
    description: "Atomic trading hub! ⚛️",
    icon: "⚛️",
  },
  {
    name: "Rarible Collection",
    url: "https://rarible.com/collection/polygon/0xa41992ad661e48c06931493e94f25816c3f1b4dd/items",
    description: "Full collection on Rarible! 🎪",
    icon: "🎪",
  },
  {
    name: "Evil Doges Collab",
    url: "https://evildoges.x.rarible.com/",
    description: "Evil Doges collaboration! 👹",
    icon: "👹",
  },
  {
    name: "Lootex",
    url: "https://lootex.io/collections/matic:0xa41992ad661e48c06931493e94f25816c3f1b4dd",
    description: "MEMEXCORP on Lootex! 🎯",
    icon: "🎯",
  },
  {
    name: "OKX NFT",
    url: "https://web3.okx.com/es-la/nft/collection/polygon/memexcorp",
    description: "MEMEXCORP on OKX! 🚀",
    icon: "🚀",
  },
]

export function MarketplaceLinks() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-red-500 mb-12">
          🛒 WEB3 MARKETPLACES 🛒
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {marketplaces.map((marketplace, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-yellow-800/30 to-red-800/30 rounded-xl p-6 border border-yellow-500/30 hover:border-yellow-400/50 transition-all duration-300 transform hover:scale-105"
            >
              <div className="text-4xl mb-4 text-center">{marketplace.icon}</div>
              <h3 className="text-lg font-bold text-white mb-2 text-center">{marketplace.name}</h3>
              <p className="text-gray-400 text-sm mb-4 text-center">{marketplace.description}</p>

              <button
                onClick={() => window.open(marketplace.url, "_blank")}
                className="w-full bg-gradient-to-r from-yellow-600 to-red-600 hover:from-yellow-700 hover:to-red-700 text-white font-bold py-3 px-4 rounded-lg transition-all duration-200 transform hover:scale-105"
              >
                🛍️ Visit Marketplace
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
