// @ts-nocheck

import Image from "@/lib/next-shims/image"
import Link from "@/lib/next-shims/link"
import { Navigation } from "@/apps/site/components/navigation"
import { VideoBackground } from "@/apps/site/components/video-background"

export default function AboutPage() {
  return (
    <div className="relative min-h-screen">
      <VideoBackground />

      <Navigation />

      <main className="relative z-10 max-w-7xl mx-auto px-4 py-24 text-white">
        {/* Hero Section */}
        <div className="flex flex-col sm:flex-row items-center gap-6 mb-12 animate-fadeInUp">
          <div className="relative w-24 h-24 sm:w-32 sm:h-32">
            <Image src="/images/memexcorp-logo.png" alt="MEMEXCORP" fill className="object-contain drop-shadow-2xl" />
          </div>
          <div className="text-center sm:text-left">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-2">ABOUT MEMEXCORP</h1>
            <p className="text-lg sm:text-xl text-orange-400">Revolutionary NFT Collection & Digital Innovation</p>
          </div>
        </div>

        {/* Main Content */}
        <div className="space-y-8">
          {/* Documentation & Info */}
          <section className="bg-gradient-to-r from-orange-900/30 to-transparent p-6 sm:p-8 rounded-2xl border border-orange-500/30 backdrop-blur-sm animate-fadeInUp hover:border-orange-400/50 transition-all">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-orange-400">Documentation & Info</h2>
            <p className="text-base sm:text-lg leading-relaxed mb-4">
              Learn everything about MEMEXCORP through our comprehensive GitBook documentation. Explore our history,
              vision, NFT collection details, and metaverse presence.
            </p>
            <a
              href="https://memexcorp.gitbook.io/memexcorp"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-6 py-3 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white font-bold rounded-xl transition-all transform hover:scale-105 active:scale-95 shadow-lg"
            >
              Read GitBook Documentation
            </a>
          </section>

          {/* The UNCUT Story */}
          <section className="bg-gradient-to-r from-orange-900/30 to-transparent p-6 sm:p-8 rounded-2xl border border-orange-500/30 backdrop-blur-sm animate-fadeInUp hover:border-orange-400/50 transition-all">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-orange-400">The UNCUT Legacy</h2>
            <p className="text-base sm:text-lg leading-relaxed mb-4">
              MEMEXCORP is a pioneering NFT collection created on the{" "}
              <span className="text-orange-400 font-bold">UNCUT</span> platform, a revolutionary marketplace that
              empowered users to create and collect unique digital assets. When UNCUT closed its platform, our NFTs
              became even more valuable and exclusive, creating a limited supply that can never be replicated.
            </p>
            <p className="text-base sm:text-lg leading-relaxed">
              <span className="text-orange-400 font-bold">UNCUT Network</span> was the best way to collect NFTs from
              2021 to 2025. MEMEXCORP stands as a lasting testament to that innovative era of digital art and blockchain
              technology.
            </p>
          </section>

          {/* Metaverse Presence */}
          <section className="bg-gradient-to-r from-orange-900/30 to-transparent p-6 sm:p-8 rounded-2xl border border-orange-500/30 backdrop-blur-sm animate-fadeInUp hover:border-orange-400/50 transition-all">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-orange-400">20+ Metaverses</h2>
            <p className="text-base sm:text-lg leading-relaxed mb-4">
              MEMEXCORP has established a presence in over 20 metaverses, creating immersive experiences across multiple
              platforms including:
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 text-sm sm:text-base">
              {["Spatial", "OnCyber", "Roomful", "Captic", "Deverso", "Bueno Art", "VRLand", "WebView Games"].map(
                (platform) => (
                  <div
                    key={platform}
                    className="bg-black/50 p-3 rounded-lg text-center hover:bg-orange-900/30 transition-colors border border-orange-500/20"
                  >
                    {platform}
                  </div>
                ),
              )}
            </div>
          </section>

          {/* Project Objective */}
          <section className="bg-gradient-to-r from-orange-900/30 to-transparent p-6 sm:p-8 rounded-2xl border border-orange-500/30 backdrop-blur-sm animate-fadeInUp hover:border-orange-400/50 transition-all">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-orange-400">
              Project Objective: Unreal Engine Metaverse Bar
            </h2>
            <p className="text-base sm:text-lg leading-relaxed mb-4">
              Our ambitious goal is to create a cutting-edge{" "}
              <span className="text-orange-400 font-bold">Unreal Engine Metaverse Bar</span> that will showcase
              MEMEXCORP's work and evolution over the years. This immersive virtual space will serve as a living
              gallery, displaying our journey, achievements, and innovations in the NFT and metaverse space.
            </p>
            <div className="bg-black/50 p-4 rounded-lg border border-orange-500/20">
              <p className="text-orange-300 font-semibold">
                This bar will be a hub for community engagement, NFT displays, and collaborative experiences.
              </p>
            </div>
          </section>

          {/* Marketplace Presence */}
          <section className="bg-gradient-to-r from-orange-900/30 to-transparent p-6 sm:p-8 rounded-2xl border border-orange-500/30 backdrop-blur-sm animate-fadeInUp hover:border-orange-400/50 transition-all">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-orange-400">Global Marketplace Presence</h2>
            <p className="text-base sm:text-lg leading-relaxed mb-4">
              MEMEXCORP NFTs are available on multiple leading marketplaces worldwide:
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 text-sm sm:text-base">
              {["OpenSea", "Rarible", "Magic Eden", "Atomic Hub", "OKX", "Loot.ex", "Sequence Market"].map(
                (marketplace) => (
                  <div
                    key={marketplace}
                    className="bg-black/50 p-3 rounded-lg text-center hover:bg-orange-900/30 transition-colors border border-orange-500/20"
                  >
                    {marketplace}
                  </div>
                ),
              )}
            </div>
          </section>

          {/* Shopify Store */}
          <section className="bg-gradient-to-r from-orange-900/30 to-transparent p-6 sm:p-8 rounded-2xl border border-orange-500/30 backdrop-blur-sm animate-fadeInUp hover:border-orange-400/50 transition-all">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-orange-400">Help Us Launch Our Shopify Store</h2>
            <p className="text-base sm:text-lg leading-relaxed mb-4">
              We're working to open our own <span className="text-orange-400 font-bold">Shopify store</span> to sell
              exclusive MEMEXCORP products with special NFT holder discounts on every purchase. Your support today helps
              us achieve this goal!
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://memexcorp.printify.me/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white font-bold py-4 px-6 rounded-xl transition-all transform hover:scale-105 active:scale-95 text-center shadow-lg"
              >
                Shop Our Current Store
              </a>
              <Link
                href="/site/collection"
                className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold py-4 px-6 rounded-xl transition-all transform hover:scale-105 active:scale-95 text-center shadow-lg"
              >
                View NFT Collection
              </Link>
            </div>
          </section>

          {/* Contract & Links */}
          <section className="bg-gradient-to-r from-orange-900/30 to-transparent p-6 sm:p-8 rounded-2xl border border-orange-500/30 backdrop-blur-sm animate-fadeInUp hover:border-orange-400/50 transition-all">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-orange-400">Smart Contract & Important Links</h2>
            <div className="space-y-4">
              <div className="bg-black/50 p-4 rounded-lg border border-orange-500/20">
                <p className="text-gray-400 text-sm mb-2">Polygon Network Contract:</p>
                <p className="font-mono text-xs sm:text-sm text-orange-300 break-all">
                  0xa41992ad661e48c06931493e94f25816c3f1b4dd
                </p>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                <a
                  href="https://polygonscan.com/address/0xa41992ad661e48c06931493e94f25816c3f1b4dd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-4 rounded-lg transition-all transform hover:scale-105 active:scale-95 text-center"
                >
                  PolygonScan
                </a>
                <a
                  href="https://linktr.ee/memexcorp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg transition-all transform hover:scale-105 active:scale-95 text-center"
                >
                  Linktree - All Links
                </a>
              </div>
            </div>
          </section>

          {/* Community */}
          <section className="bg-gradient-to-r from-orange-900/30 to-transparent p-6 sm:p-8 rounded-2xl border border-orange-500/30 backdrop-blur-sm animate-fadeInUp hover:border-orange-400/50 transition-all">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-orange-400">Join Our Community</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              <a
                href="https://discord.com/invite/uAq62Z3xdH"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-4 rounded-lg transition-all transform hover:scale-105 active:scale-95 text-center"
              >
                Discord
              </a>
              <a
                href="https://www.instagram.com/MEMEXCORPSTORE/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-pink-600 hover:bg-pink-700 text-white font-bold py-4 px-4 rounded-lg transition-all transform hover:scale-105 active:scale-95 text-center"
              >
                Instagram
              </a>
              <a
                href="https://www.youtube.com/watch?v=AQovUuIun5A&t=1s"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-4 rounded-lg transition-all transform hover:scale-105 active:scale-95 text-center"
              >
                YouTube
              </a>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}
