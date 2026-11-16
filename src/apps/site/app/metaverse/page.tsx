// @ts-nocheck
import { Navigation } from "@/apps/site/components/navigation"
import { VideoBackground } from "@/apps/site/components/video-background"

const metaverseSpaces = [
  {
    platform: "OnCyber",
    spaces: [{ name: "MEMEXCORP OG", url: "https://oncyber.io/spaces/6uSYxwu96qSTUS8dFsCY" }],
    color: "from-blue-600 to-blue-800",
  },
  {
    platform: "Deverso",
    spaces: [
      {
        name: "XCORP-1",
        url: "https://dverso.io/map/xcorp-1?utm_source=copy_link&utm_medium=copy&utm_campaign=copy_link",
      },
      {
        name: "Art Room",
        url: "https://dverso.io/map/memexcorp?utm_source=copy_link&utm_medium=copy&utm_campaign=copy_link",
      },
    ],
    color: "from-purple-600 to-purple-800",
  },
  {
    platform: "Captic",
    spaces: [{ name: "MEMEXCORP Office", url: "https://vrland.io/7OTVA3/MEMEXCORP-OFFICE" }],
    color: "from-green-600 to-green-800",
  },
  {
    platform: "Spatial",
    spaces: [
      {
        name: "MEMEXCORP",
        url: "https://www.spatial.io/s/MEMEXCORP-6683c70491029b1ee6049d2a?share=6289288069321165031",
      },
      {
        name: "MEMEXCORP Homes",
        url: "https://www.spatial.io/s/MEMEXCORP-Homes-6683e2ee91029b1ee604b171?share=1020569617512159117",
      },
      {
        name: "MEMEXCORP X11",
        url: "https://www.spatial.io/s/MEMEXCORP-X11-66d516b4ffe703dffa628edd?share=3516520864989714374",
      },
    ],
    color: "from-orange-600 to-orange-800",
  },
  {
    platform: "Roomful",
    spaces: [
      { name: "MEMEXCORP Store", url: "https://share.roomful.co/room/6q9h3qkwtx8bzf" },
      { name: "Island MEMEXCORP", url: "https://beta.roomful.net/auth?callback=room/t2zt3knr8zk8vk" },
      { name: "MEMEXCORP Relax", url: "https://beta.roomful.net/auth?callback=room%2F3dpvhq0vqhskzt" },
      { name: "MEMEXCORP Webinar", url: "https://beta.roomful.net/auth?callback=room/v85vq9sw88k19m" },
      { name: "MEMEXCORP MetaCasino", url: "https://beta.roomful.net/room/w46f5b8f60m8v9" },
      { name: "MEMEXCORP News", url: "https://beta.roomful.net/auth?callback=room%2F937z2c6tsf6p49" },
    ],
    color: "from-red-600 to-red-800",
  },
  {
    platform: "Bueno Art Mini-Games",
    spaces: [
      { name: "Story Telling", url: "https://worlds.bueno.art/77q4rhuc/x24" },
      { name: "MEMEXCORP Base", url: "https://worlds.bueno.art/77q4rhuc" },
      { name: "MEMEXCORP 3408", url: "https://worlds.bueno.art/77q4rhuc/fgj" },
      { name: "MEMEXCORP Land", url: "https://worlds.bueno.art/77q4rhuc/x45" },
    ],
    color: "from-yellow-600 to-yellow-800",
  },
]

export default function MetaversePage() {
  return (
    <div className="relative min-h-screen">
      <VideoBackground />

      <Navigation />

      <main className="relative z-10 max-w-7xl mx-auto px-4 py-24 text-white">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 text-center animate-fadeInUp">20+ Metaverses</h1>
        <p
          className="text-lg sm:text-xl text-center text-gray-300 mb-12 animate-fadeInUp"
          style={{ animationDelay: "0.1s" }}
        >
          Experience MEMEXCORP across multiple virtual worlds and platforms
        </p>

        {/* Metaverse Platforms */}
        <div className="space-y-8 mb-12">
          {metaverseSpaces.map((platform, platformIndex) => (
            <div
              key={platform.platform}
              className="p-6 sm:p-8 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 animate-fadeInUp hover:border-orange-400/30 transition-all"
              style={{ animationDelay: `${0.2 + platformIndex * 0.1}s` }}
            >
              <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-orange-400">{platform.platform}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {platform.spaces.map((space, spaceIndex) => (
                  <a key={spaceIndex} href={space.url} target="_blank" rel="noopener noreferrer" className="group">
                    <div className="p-5 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/30 transition-all transform hover:scale-105 active:scale-95 h-full flex flex-col justify-between hover:shadow-xl">
                      <h3 className="text-lg font-bold mb-2">{space.name}</h3>
                      <div className="text-sm font-bold text-orange-400 group-hover:text-orange-300 flex items-center gap-2">
                        Visit Space <span>→</span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Project Vision */}
        <div
          className="p-6 sm:p-8 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 animate-fadeInUp mb-8"
          style={{ animationDelay: "0.9s" }}
        >
          <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-orange-400">
            Project Vision: Unreal Engine Metaverse Bar
          </h2>
          <div className="space-y-4 text-base sm:text-lg">
            <p>
              Our ambitious goal is to create a cutting-edge{" "}
              <span className="text-orange-400 font-bold">Unreal Engine Metaverse Bar</span> that will showcase
              MEMEXCORP's evolution from 2021 to present day.
            </p>
            <p>
              This immersive virtual space will serve as a living gallery, community hub, and interactive experience
              center displaying our complete journey through the NFT and metaverse landscape.
            </p>
            <div className="mt-6 p-4 sm:p-6 bg-black/40 backdrop-blur-md rounded-2xl border border-orange-600/20">
              <h3 className="text-lg sm:text-xl font-bold mb-3 text-orange-300">Coming Features:</h3>
              <ul className="space-y-2 text-sm sm:text-base">
                <li className="flex items-start gap-2">
                  <span className="text-orange-400 mt-1">▸</span>
                  <span>Interactive NFT galleries showcasing the complete MEMEXCORP collection</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-400 mt-1">▸</span>
                  <span>Virtual events, community meetups, and exclusive holder experiences</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-400 mt-1">▸</span>
                  <span>Timeline exhibition displaying our journey from UNCUT to present</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-400 mt-1">▸</span>
                  <span>Cross-metaverse portal system connecting all MEMEXCORP spaces</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-400 mt-1">▸</span>
                  <span>Exclusive areas for NFT holders with special rewards and content</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div
          className="p-6 sm:p-8 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 animate-fadeInUp"
          style={{ animationDelay: "1.0s" }}
        >
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-orange-400">Connect With Us</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <a
              href="https://discord.com/invite/uAq62Z3xdH"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-4 rounded-2xl bg-indigo-500/20 backdrop-blur-xl border border-indigo-400/30 hover:bg-indigo-500/30 hover:border-indigo-400/50 text-white font-bold transition-all transform hover:scale-105 active:scale-95 text-center shadow-xl"
            >
              Discord Community
            </a>
            <a
              href="https://www.instagram.com/MEMEXCORPSTORE/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-4 rounded-2xl bg-pink-500/20 backdrop-blur-xl border border-pink-400/30 hover:bg-pink-500/30 hover:border-pink-400/50 text-white font-bold transition-all transform hover:scale-105 active:scale-95 text-center shadow-xl"
            >
              Instagram
            </a>
            <a
              href="https://www.youtube.com/watch?v=AQovUuIun5A&t=1s"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-4 rounded-2xl bg-red-500/20 backdrop-blur-xl border border-red-400/30 hover:bg-red-500/30 hover:border-red-400/50 text-white font-bold transition-all transform hover:scale-105 active:scale-95 text-center shadow-xl"
            >
              YouTube Intro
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
