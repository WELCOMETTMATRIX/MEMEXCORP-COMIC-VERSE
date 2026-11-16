// @ts-nocheck

import Image from "@/lib/next-shims/image"
import { useState } from "react"
import { Instagram, Youtube } from "lucide-react"

export function Navigation() {
  const [showSocials, setShowSocials] = useState(false)
  const [showBuy, setShowBuy] = useState(false)
  const [showCollection, setShowCollection] = useState(false)
  const [showMarkets, setShowMarkets] = useState(false)
  const [showMetaverse, setShowMetaverse] = useState(false)

  const closeAllDropdowns = () => {
    setShowSocials(false)
    setShowBuy(false)
    setShowCollection(false)
    setShowMarkets(false)
    setShowMetaverse(false)
    setShowROADMAP(false)
  }

  return (
    <nav className="absolute top-0 left-0 right-0 z-50">
      <div className="mx-4 mt-4 rounded-3xl bg-white/10 backdrop-blur-2xl border border-white/20 shadow-2xl shadow-black/50">
        <div className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
          <a href="/site/site" className="w-12 h-12 sm:w-14 sm:h-14 relative hover:scale-110 transition-transform">
            <Image src="/images/memexcorp-logo.png" alt="MEMEXCORP" fill className="object-contain drop-shadow-lg" />
          </a>

          <div className="flex gap-3 items-center">
            <a
              href="/site/site"
              className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md transition-all border border-white/10 text-white font-bold text-sm"
            >
              HOME
            </a>

            <a
              href="/site/about"
              className="px-4 py-2 rounded-full hover:bg-white/10 backdrop-blur-md transition-all text-white font-bold text-sm"
            >
              ABOUT
            </a>

            <a
              href="/site/roadmap"
              className="px-4 py-2 rounded-full hover:bg-white/10 backdrop-blur-md transition-all text-white font-bold text-sm"
            >
              ROADMAP
            </a>

            <div className="relative">
              <button
                onClick={() => {
                  setShowCollection(!showCollection)
                  setShowSocials(false)
                  setShowBuy(false)
                  setShowMarkets(false)
                  setShowMetaverse(false)
                }}
                className="px-5 py-2.5 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md text-white font-bold text-sm transition-all border border-white/30 flex items-center gap-2"
              >
                COLLECTION
                <svg
                  className={`w-4 h-4 transition-transform ${showCollection ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {showCollection && (
                <div className="absolute top-full mt-2 right-0 w-72 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-200 overflow-hidden animate-slideDown">
                  <div className="p-2 space-y-1">
                    <a
                      href="/site/collection"
                      className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 rounded-lg transition-colors group"
                    >
                      <span className="font-semibold text-gray-800">View NFT Collection</span>
                    </a>
                    <a
                      href="https://opensea.io/collection/memexcorp"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 px-4 py-3 hover:bg-blue-50 rounded-lg transition-colors group"
                    >
                      <span className="font-semibold text-gray-800">OpenSea Collection</span>
                    </a>
                    <a
                      href="https://polygonscan.com/token/0xa41992ad661e48c06931493e94f25816c3f1b4dd"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 px-4 py-3 hover:bg-purple-50 rounded-lg transition-colors group"
                    >
                      <span className="font-semibold text-gray-800">PolygonScan Contract</span>
                    </a>
                  </div>
                </div>
              )}
            </div>

            <div className="relative">
              <button
                onClick={() => {
                  setShowMarkets(!showMarkets)
                  setShowSocials(false)
                  setShowBuy(false)
                  setShowCollection(false)
                  setShowMetaverse(false)
                }}
                className="px-5 py-2.5 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md text-white font-bold text-sm transition-all border border-white/30 flex items-center gap-2"
              >
                MARKETS
                <svg
                  className={`w-4 h-4 transition-transform ${showMarkets ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {showMarkets && (
                <div className="absolute top-full mt-2 right-0 w-72 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-200 overflow-hidden animate-slideDown max-h-96 overflow-y-auto">
                  <div className="p-2 space-y-1">
                    <a
                      href="/site/marketplaces"
                      className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 rounded-lg transition-colors group"
                    >
                      <span className="font-semibold text-gray-800">All Marketplaces</span>
                    </a>
                    <a
                      href="https://opensea.io/collection/memexcorp"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 px-4 py-3 hover:bg-blue-50 rounded-lg transition-colors group"
                    >
                      <span className="font-semibold text-gray-800">OpenSea</span>
                    </a>
                    <a
                      href="https://rarible.com/memexcorp/items"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 px-4 py-3 hover:bg-pink-50 rounded-lg transition-colors group"
                    >
                      <span className="font-semibold text-gray-800">Rarible</span>
                    </a>
                    <a
                      href="https://magiceden.io/collections/polygon/memexcorp"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 px-4 py-3 hover:bg-purple-50 rounded-lg transition-colors group"
                    >
                      <span className="font-semibold text-gray-800">Magic Eden</span>
                    </a>
                    <a
                      href="https://wax.atomichub.io/market?collection_name=memexcorp"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 px-4 py-3 hover:bg-teal-50 rounded-lg transition-colors group"
                    >
                      <span className="font-semibold text-gray-800">AtomicHub</span>
                    </a>
                    <a
                      href="https://www.okx.com/web3/marketplace/nft/collection/polygon/memexcorp"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 rounded-lg transition-colors group"
                    >
                      <span className="font-semibold text-gray-800">OKX</span>
                    </a>
                  </div>
                </div>
              )}
            </div>

            <div className="relative">
              <button
                onClick={() => {
                  setShowMetaverse(!showMetaverse)
                  setShowSocials(false)
                  setShowBuy(false)
                  setShowCollection(false)
                  setShowMarkets(false)
                }}
                className="px-5 py-2.5 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md text-white font-bold text-sm transition-all border border-white/30 flex items-center gap-2"
              >
                METAVERSE
                <svg
                  className={`w-4 h-4 transition-transform ${showMetaverse ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {showMetaverse && (
                <div className="absolute top-full mt-2 right-0 w-72 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-200 overflow-hidden animate-slideDown max-h-96 overflow-y-auto">
                  <div className="p-2 space-y-1">
                    <a
                      href="/site/metaverse"
                      className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 rounded-lg transition-colors group"
                    >
                      <span className="font-semibold text-gray-800">All Metaverses</span>
                    </a>
                    <div className="px-4 py-2 bg-gray-50/80">
                      <h3 className="font-bold text-gray-700 text-xs">OnCyber</h3>
                    </div>
                    <a
                      href="https://oncyber.io/spaces/6uSYxwu96qSTUS8dFsCY"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 px-4 py-3 hover:bg-blue-50 rounded-lg transition-colors group"
                    >
                      <span className="font-semibold text-gray-800 text-sm">MEMEXCORP OG</span>
                    </a>
                    <div className="px-4 py-2 bg-gray-50/80">
                      <h3 className="font-bold text-gray-700 text-xs">Deverso</h3>
                    </div>
                    <a
                      href="https://dverso.io/map/xcorp-1?utm_source=copy_link&utm_medium=copy&utm_campaign=copy_link"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 px-4 py-3 hover:bg-purple-50 rounded-lg transition-colors group"
                    >
                      <span className="font-semibold text-gray-800 text-sm">XCORP-1</span>
                    </a>
                    <a
                      href="https://dverso.io/map/memexcorp?utm_source=copy_link&utm_medium=copy&utm_campaign=copy_link"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 px-4 py-3 hover:bg-purple-50 rounded-lg transition-colors group"
                    >
                      <span className="font-semibold text-gray-800 text-sm">Art Room</span>
                    </a>
                    <div className="px-4 py-2 bg-gray-50/80">
                      <h3 className="font-bold text-gray-700 text-xs">Captic</h3>
                    </div>
                    <a
                      href="https://vrland.io/7OTVA3/MEMEXCORP-OFFICE"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 px-4 py-3 hover:bg-teal-50 rounded-lg transition-colors group"
                    >
                      <span className="font-semibold text-gray-800 text-sm">MEMEXCORP Office</span>
                    </a>
                    <div className="px-4 py-2 bg-gray-50/80">
                      <h3 className="font-bold text-gray-700 text-xs">Spatial</h3>
                    </div>
                    <a
                      href="https://www.spatial.io/s/MEMEXCORP-6683c70491029b1ee6049d2a?share=6289288069321165031"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 px-4 py-3 hover:bg-green-50 rounded-lg transition-colors group"
                    >
                      <span className="font-semibold text-gray-800 text-sm">MEMEXCORP</span>
                    </a>
                    <a
                      href="https://www.spatial.io/s/MEMEXCORP-Homes-6683e2ee91029b1ee604b171?share=1020569617512159117"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 px-4 py-3 hover:bg-green-50 rounded-lg transition-colors group"
                    >
                      <span className="font-semibold text-gray-800 text-sm">MEMEXCORP Homes</span>
                    </a>
                    <a
                      href="https://www.spatial.io/s/MEMEXCORP-X11-66d516b4ffe703dffa628edd?share=3516520864989714374"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 px-4 py-3 hover:bg-green-50 rounded-lg transition-colors group"
                    >
                      <span className="font-semibold text-gray-800 text-sm">MEMEXCORP X11</span>
                    </a>
                  </div>
                </div>
              )}
            </div>

            <div className="relative">
              <button
                onClick={() => {
                  setShowSocials(!showSocials)
                  setShowBuy(false)
                  setShowCollection(false)
                  setShowMarkets(false)
                  setShowMetaverse(false)
                }}
                className="px-5 py-2.5 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md text-white font-bold text-sm transition-all border border-white/30 flex items-center gap-2"
              >
                SOCIALS
                <svg
                  className={`w-4 h-4 transition-transform ${showSocials ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {showSocials && (
                <div className="absolute top-full mt-2 right-0 w-72 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-200 overflow-hidden animate-slideDown">
                  {/* AZUKI */}
                  <div className="border-b border-gray-200">
                    <div className="px-4 py-3 bg-gray-50/80">
                      <h3 className="font-bold text-gray-700 text-sm">AZUKI</h3>
                    </div>
                    <div className="p-2 space-y-1">
                      <a
                        href="https://www.instagram.com/MEMEXCORPSTORE/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 rounded-lg transition-colors group"
                      >
                        <Instagram className="w-6 h-6 group-hover:text-pink-600 transition-colors" />
                        <span className="font-semibold text-gray-800">INSTAGRAM</span>
                      </a>
                      <a
                        href="https://www.youtube.com/watch?v=AQovUuIun5A&t=1s"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 rounded-lg transition-colors group"
                      >
                        <Youtube className="w-6 h-6 group-hover:text-red-600 transition-colors" />
                        <span className="font-semibold text-gray-800">YOUTUBE</span>
                      </a>
                    </div>
                  </div>

                  {/* BERNZ */}
                  <div className="border-b border-gray-200">
                    <div className="px-4 py-3 bg-gray-50/80">
                      <h3 className="font-bold text-gray-700 text-sm">BERNZ</h3>
                    </div>
                    <div className="p-2 space-y-1">
                      <a
                        href="https://www.instagram.com/bernzcollector/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 rounded-lg transition-colors group"
                      >
                        <Instagram className="w-6 h-6 group-hover:text-pink-600 transition-colors" />
                        <span className="font-semibold text-gray-800">INSTAGRAM</span>
                      </a>
                      <a
                        href="https://www.tiktok.com/@dogekingmikex"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 rounded-lg transition-colors group"
                      >
                        <svg
                          className="w-6 h-6 group-hover:text-gray-800 transition-colors"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z" />
                        </svg>
                        <span className="font-semibold text-gray-800">TIKTOK</span>
                      </a>
                    </div>
                  </div>

                  {/* Discord */}
                  <div className="p-2">
                    <a
                      href="https://discord.com/invite/uAq62Z3xdH"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 rounded-lg transition-colors group"
                    >
                      <svg
                        className="w-6 h-6 group-hover:text-indigo-600 transition-colors"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028c.36.698.772 1.362 1.226 1.994a.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128 10.2 10.2 0 00.372-.292.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                      </svg>
                      <span className="font-semibold text-gray-800">JOIN DISCORD</span>
                    </a>
                  </div>
                </div>
              )}
            </div>

            <div className="relative">
              <button
                onClick={() => {
                  setShowBuy(!showBuy)
                  setShowSocials(false)
                  setShowCollection(false)
                  setShowMarkets(false)
                  setShowMetaverse(false)
                }}
                className="px-5 py-2.5 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md text-white font-bold text-sm transition-all border border-white/30 flex items-center gap-2"
              >
                BUY
                <svg
                  className={`w-4 h-4 transition-transform ${showBuy ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {showBuy && (
                <div className="absolute top-full mt-2 right-0 w-64 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-200 overflow-hidden animate-slideDown">
                  <div className="p-2 space-y-1">
                    <a
                      href="https://opensea.io/collection/memexcorp"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 px-4 py-3 hover:bg-blue-50 rounded-lg transition-colors group"
                    >
                      <div className="w-6 h-6 bg-blue-500 rounded-full group-hover:scale-110 transition-transform" />
                      <span className="font-semibold text-gray-800">OpenSea</span>
                    </a>
                    <a
                      href="https://memexcorp.printify.me/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 px-4 py-3 hover:bg-green-50 rounded-lg transition-colors group"
                    >
                      <div className="w-6 h-6 bg-green-500 rounded-full group-hover:scale-110 transition-transform" />
                      <span className="font-semibold text-gray-800">Printify Store</span>
                    </a>
                    <a
                      href="https://linktr.ee/memexcorp"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 px-4 py-3 hover:bg-purple-50 rounded-lg transition-colors group"
                    >
                      <div className="w-6 h-6 bg-purple-500 rounded-full group-hover:scale-110 transition-transform" />
                      <span className="font-semibold text-gray-800">Linktree</span>
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slideDown {
          animation: slideDown 0.2s ease-out forwards;
        }
      `}</style>
    </nav>
  )
}
