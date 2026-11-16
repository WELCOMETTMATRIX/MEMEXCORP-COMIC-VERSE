// @ts-nocheck

import { Navigation } from "@/apps/site/components/navigation"
import { VideoBackground } from "@/apps/site/components/video-background"
import { Rocket, Target, Zap, Trophy } from "lucide-react"

export default function RoadmapPage() {
  const quarters = [
    {
      quarter: "Q1 2026",
      title: "Foundation & Community",
      icon: Rocket,
      color: "from-blue-600 to-cyan-600",
      tasks: [
        {
          title: "Launch MEMEXCORP Website & Hub",
          status: "completed",
          description: "Complete redesign with glassmorphic UI, metaverse links, and NFT integration",
        },
        {
          title: "GitBook Documentation",
          status: "in-progress",
          description: "Comprehensive project documentation and guides for community",
        },
        {
          title: "Community Growth Campaign",
          status: "in-progress",
          description: "Discord, Instagram, TikTok, and YouTube content strategy",
        },
        {
          title: "Metaverse Expansion",
          status: "in-progress",
          description: "Enhance presence across 20+ metaverse platforms",
        },
      ],
    },
    {
      quarter: "Q2 2026",
      title: "Shopify Store Launch",
      icon: Target,
      color: "from-purple-600 to-pink-600",
      tasks: [
        {
          title: "Shopify Store Setup",
          status: "planned",
          description: "Launch official MEMEXCORP merchandise store with Shopify",
        },
        {
          title: "NFT Holder Discounts",
          status: "planned",
          description: "Exclusive discounts for NFT holders on every purchase",
        },
        {
          title: "Product Line Expansion",
          status: "planned",
          description: "New merchandise designs and limited edition collections",
        },
        {
          title: "Marketing Campaign",
          status: "planned",
          description: "Cross-platform promotion for store launch",
        },
      ],
    },
    {
      quarter: "Q3 2026",
      title: "Unreal Engine Bar Development",
      icon: Zap,
      color: "from-orange-600 to-red-600",
      tasks: [
        {
          title: "Unreal Engine Bar Prototype",
          status: "planned",
          description: "Begin development of interactive metaverse bar",
        },
        {
          title: "Timeline Exhibition",
          status: "planned",
          description: "Create virtual gallery showing MEMEXCORP history (2021-2026)",
        },
        {
          title: "Interactive Features",
          status: "planned",
          description: "NFT displays, community spaces, and event areas",
        },
        {
          title: "Beta Testing",
          status: "planned",
          description: "Limited access for NFT holders to test and provide feedback",
        },
      ],
    },
    {
      quarter: "Q4 2026",
      title: "Grand Launch & Expansion",
      icon: Trophy,
      color: "from-green-600 to-emerald-600",
      tasks: [
        {
          title: "Unreal Engine Bar Launch",
          status: "planned",
          description: "Official opening of MEMEXCORP metaverse bar",
        },
        {
          title: "Exclusive Events",
          status: "planned",
          description: "Virtual meetups, NFT showcases, and community celebrations",
        },
        {
          title: "Cross-Metaverse Portals",
          status: "planned",
          description: "Connect all MEMEXCORP spaces with portal system",
        },
        {
          title: "Year-End Celebration",
          status: "planned",
          description: "Special rewards and surprises for community members",
        },
      ],
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-500/20 text-green-400 border-green-400/30"
      case "in-progress":
        return "bg-blue-500/20 text-blue-400 border-blue-400/30"
      case "planned":
        return "bg-gray-500/20 text-gray-400 border-gray-400/30"
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-400/30"
    }
  }

  return (
    <div className="relative min-h-screen">
      <VideoBackground />
      <Navigation />

      <main className="relative z-10 max-w-7xl mx-auto px-4 py-24 text-white">
        <div className="text-center mb-12 animate-fadeInUp">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4">MEMEXCORP ROADMAP</h1>
          <p className="text-lg sm:text-xl text-gray-300">Our Journey to the Future</p>
        </div>

        <div className="space-y-8">
          {quarters.map((quarter, index) => {
            const Icon = quarter.icon
            return (
              <div
                key={quarter.quarter}
                className="p-6 sm:p-8 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-orange-400/30 transition-all animate-fadeInUp"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className={`p-4 rounded-2xl bg-gradient-to-br ${quarter.color}`}>
                    <Icon className="w-8 h-8" />
                  </div>
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-bold">{quarter.quarter}</h2>
                    <p className="text-lg text-orange-400">{quarter.title}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {quarter.tasks.map((task, taskIndex) => (
                    <div
                      key={taskIndex}
                      className="p-5 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all"
                    >
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <h3 className="text-lg font-bold">{task.title}</h3>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(task.status)} whitespace-nowrap`}
                        >
                          {task.status.toUpperCase().replace("-", " ")}
                        </span>
                      </div>
                      <p className="text-gray-300 text-sm sm:text-base">{task.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        <div
          className="mt-12 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-orange-900/30 to-transparent border border-orange-500/30 backdrop-blur-xl animate-fadeInUp"
          style={{ animationDelay: "0.5s" }}
        >
          <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-orange-400">Join Our Journey</h2>
          <p className="text-base sm:text-lg leading-relaxed mb-6">
            Be part of MEMEXCORP's evolution. Follow our progress, participate in our community, and help us shape the
            future of NFTs and the metaverse.
          </p>
          <div className="grid sm:grid-cols-3 gap-4">
            <a
              href="https://discord.com/invite/uAq62Z3xdH"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-4 rounded-2xl bg-indigo-500/20 backdrop-blur-xl border border-indigo-400/30 hover:bg-indigo-500/30 text-white font-bold transition-all transform hover:scale-105 text-center"
            >
              Discord
            </a>
            <a
              href="https://linktr.ee/memexcorp"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-4 rounded-2xl bg-green-500/20 backdrop-blur-xl border border-green-400/30 hover:bg-green-500/30 text-white font-bold transition-all transform hover:scale-105 text-center"
            >
              Linktree
            </a>
            <a
              href="/site/collection"
              className="px-6 py-4 rounded-2xl bg-orange-500/20 backdrop-blur-xl border border-orange-400/30 hover:bg-orange-500/30 text-white font-bold transition-all transform hover:scale-105 text-center"
            >
              View NFTs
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
