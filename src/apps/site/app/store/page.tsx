// @ts-nocheck

import Image from "@/lib/next-shims/image"
import Link from "@/lib/next-shims/link"

export default function StorePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-orange-950/20 to-black text-white">
      <nav className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-orange-900/30">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/site/site" className="flex items-center gap-3 group">
            <div className="relative w-12 h-12">
              <Image src="/images/memexcorp-logo.png" alt="MEMEXCORP Logo" fill className="object-contain" />
            </div>
            <span className="text-2xl font-bold group-hover:text-orange-400 transition-colors">MEMEXCORP</span>
          </Link>
          <div className="flex gap-4 sm:gap-6 font-bold text-sm sm:text-base">
            <Link href="/site/site" className="hover:text-orange-400 transition-colors">
              HOME
            </Link>
            <Link href="/site/about" className="hover:text-orange-400 transition-colors">
              ABOUT
            </Link>
            <Link href="/site/marketplaces" className="hover:text-orange-400 transition-colors">
              MARKETPLACES
            </Link>
            <Link href="/site/metaverse" className="hover:text-orange-400 transition-colors">
              METAVERSE
            </Link>
            <Link href="/site/store" className="text-orange-400">
              STORE
            </Link>
            <Link href="/site/store" className="text-orange-400">
              ROADMAP
            </Link>
          </div>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-12 sm:py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl sm:text-6xl font-bold mb-4 text-center animate-fadeInUp">Official Store</h1>
          <p className="text-xl text-center text-gray-300 mb-12 animate-fadeInUp" style={{ animationDelay: "0.1s" }}>
            Exclusive merchandise with special discounts for NFT holders
          </p>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <a
              href="https://memexcorp.printify.me/"
              target="_blank"
              rel="noopener noreferrer"
              className="group animate-fadeInUp"
              style={{ animationDelay: "0.2s" }}
            >
              <div className="bg-gradient-to-br from-orange-600 to-orange-800 p-8 rounded-xl border-2 border-transparent hover:border-orange-400 transition-all hover:scale-105 hover:shadow-2xl hover:shadow-orange-500/30 h-full">
                <div className="text-6xl mb-4">🛍️</div>
                <h3 className="text-3xl font-bold mb-3">Current Store</h3>
                <p className="text-white/90 mb-4">
                  Visit our Printify store for exclusive MEMEXCORP merchandise including t-shirts, hoodies, accessories,
                  and more!
                </p>
                <div className="flex items-center text-lg font-bold text-white group-hover:gap-3 gap-2 transition-all">
                  Shop Now →
                </div>
              </div>
            </a>

            <div className="group animate-fadeInUp" style={{ animationDelay: "0.3s" }}>
              <div className="bg-gradient-to-br from-purple-600 to-purple-800 p-8 rounded-xl border-2 border-purple-400/50 h-full">
                <div className="text-6xl mb-4">🚀</div>
                <h3 className="text-3xl font-bold mb-3">Coming Soon</h3>
                <p className="text-white/90 mb-4">
                  We're working on launching our own Shopify store with integrated NFT verification for exclusive holder
                  discounts!
                </p>
                <div className="flex items-center text-lg font-bold text-white/70">In Development</div>
              </div>
            </div>
          </div>

          <div
            className="bg-gradient-to-r from-orange-900/30 to-transparent p-8 rounded-xl border border-orange-900/50 mb-8 animate-fadeInUp"
            style={{ animationDelay: "0.4s" }}
          >
            <h2 className="text-3xl font-bold mb-4 text-orange-400">NFT Holder Benefits</h2>
            <div className="space-y-4 text-lg">
              <p className="mb-6">
                As a MEMEXCORP NFT holder, you'll receive exclusive benefits when shopping at our official stores:
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-black/50 p-4 rounded-lg border border-orange-600/30">
                  <div className="text-3xl mb-2">💎</div>
                  <h4 className="font-bold mb-2">Exclusive Discounts</h4>
                  <p className="text-base text-gray-300">Special pricing on all merchandise for verified NFT holders</p>
                </div>
                <div className="bg-black/50 p-4 rounded-lg border border-orange-600/30">
                  <div className="text-3xl mb-2">🎁</div>
                  <h4 className="font-bold mb-2">Early Access</h4>
                  <p className="text-base text-gray-300">First look at new products and limited editions</p>
                </div>
                <div className="bg-black/50 p-4 rounded-lg border border-orange-600/30">
                  <div className="text-3xl mb-2">🌟</div>
                  <h4 className="font-bold mb-2">Limited Editions</h4>
                  <p className="text-base text-gray-300">Access to holder-only exclusive merchandise</p>
                </div>
                <div className="bg-black/50 p-4 rounded-lg border border-orange-600/30">
                  <div className="text-3xl mb-2">📦</div>
                  <h4 className="font-bold mb-2">Free Shipping</h4>
                  <p className="text-base text-gray-300">Complimentary shipping on qualifying orders</p>
                </div>
              </div>
            </div>
          </div>

          <div
            className="text-center p-8 bg-gradient-to-r from-transparent via-orange-900/20 to-transparent rounded-xl animate-fadeInUp"
            style={{ animationDelay: "0.5s" }}
          >
            <h3 className="text-2xl font-bold mb-4">Support MEMEXCORP</h3>
            <p className="text-lg text-gray-300 mb-6">
              Every purchase helps us grow and develop new experiences for our community. Thank you for your support!
            </p>
            <a
              href="https://memexcorp.printify.me/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-lg transition-all hover:scale-105 active:scale-95"
            >
              Visit Our Store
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
