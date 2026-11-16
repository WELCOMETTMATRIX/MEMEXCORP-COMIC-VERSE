// @ts-nocheck

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Zap } from "lucide-react"

const websiteLinks = [
  {
    name: "MEMEXCORP NEXUS",
    url: "https://memex-nexus-verse-48.lovable.app",
    description: "Primary protocol interface and command center",
    icon: "🏠",
    category: "CORE",
    openInApp: true,
    status: "ACTIVE",
  },
  {
    name: "NFT Hero Section",
    url: "https://v0-landing-nft-hero-section-u6.vercel.app",
    description: "Hero protocol landing interface",
    icon: "🚀",
    category: "CORE",
    openInApp: true,
    status: "ACTIVE",
  },
  {
    name: "MEMEXCORP Map",
    url: "https://dverso.io/map/memexcorp?utm_source=copy_link&utm_medium=copy&utm_campaign=copy_link",
    description: "Interactive universe mapping system",
    icon: "🗺️",
    category: "EXPLORATION",
    openInApp: false,
    status: "ACTIVE",
  },
  {
    name: "XCORP Territory",
    url: "https://dverso.io/map/xcorp-1?utm_source=copy_link&utm_medium=copy&utm_campaign=copy_link",
    description: "Extended corporate territory interface",
    icon: "🏢",
    category: "EXPLORATION",
    openInApp: false,
    status: "ACTIVE",
  },
  {
    name: "VR Office Space",
    url: "https://vrland.io/7OTVA3/MEMEXCORP-OFFICE",
    description: "Virtual reality headquarters environment",
    icon: "🥽",
    category: "METAVERSE",
    openInApp: false,
    status: "ACTIVE",
  },
  {
    name: "Space Gems Gallery",
    url: "https://oncyber.io/spaces/M0cnvrow1tcaxKmuoALd",
    description: "Cosmic artifact exhibition space",
    icon: "💎",
    category: "GALLERY",
    openInApp: false,
    status: "PROTECTED",
  },
  {
    name: "Art Creators Hub",
    url: "https://oncyber.io/spaces/6uSYxwu96qSTUS8dFsCY",
    description: "Collaborative artist development platform",
    icon: "🎨",
    category: "GALLERY",
    openInApp: false,
    status: "ACTIVE",
  },
  {
    name: "Creative Lab",
    url: "https://oncyber.io/spaces/qyx3d6Ebq1KQYjB77BUn",
    description: "Advanced art generation laboratory",
    icon: "🧪",
    category: "GALLERY",
    openInApp: false,
    status: "ACTIVE",
  },
  {
    name: "Showcase 2.0",
    url: "https://oncyber.io/memexcorpstore?coords=0.51x1.97x-12.80x1.55",
    description: "Next-generation exhibition platform",
    icon: "✨",
    category: "GALLERY",
    openInApp: false,
    status: "BETA",
  },
]

export function WebsiteLinks() {
  const handleLinkClick = (link: (typeof websiteLinks)[0]) => {
    if (link.openInApp) {
      // For in-app URLs, create iframe or embedded view
      window.open(link.url, "_blank", "width=1200,height=800")
    } else {
      // For external URLs, open in new tab
      window.open(link.url, "_blank")
    }
  }

  const categories = [...new Set(websiteLinks.map((link) => link.category))]

  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="terminal-window p-6 mb-12 neon-glow">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
            <span className="text-muted-foreground text-sm ml-2 font-mono">memexcorp@network:~/endpoints$</span>
          </div>
          <h2 className="text-4xl font-bold text-emerald-400 font-mono terminal-cursor">NETWORK_ENDPOINTS.json</h2>
          <p className="text-muted-foreground mt-2 font-mono text-sm">
            {">"} curl -X GET https://api.memexcorp.network/endpoints
          </p>
        </div>

        {categories.map((category) => (
          <div key={category} className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <Badge variant="outline" className="font-mono text-emerald-400 border-emerald-400">
                {category}_SERVICES
              </Badge>
              <div className="h-px bg-border flex-1"></div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {websiteLinks
                .filter((link) => link.category === category)
                .map((link, index) => (
                  <Card
                    key={index}
                    className="terminal-window neon-glow hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between mb-2">
                        <div className="text-2xl">{link.icon}</div>
                        <Badge
                          variant={
                            link.status === "ACTIVE" ? "default" : link.status === "BETA" ? "secondary" : "outline"
                          }
                          className="font-mono text-xs"
                        >
                          {link.status}
                        </Badge>
                      </div>

                      <CardTitle className="text-emerald-400 font-mono text-lg">{link.name}</CardTitle>
                      <CardDescription className="font-mono text-xs">{link.description}</CardDescription>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      <div className="bg-muted/30 p-2 rounded font-mono text-xs break-all">{link.url}</div>

                      <div className="flex gap-2">
                        <Button
                          onClick={() => handleLinkClick(link)}
                          className="flex-1 font-mono text-xs"
                          variant={link.openInApp ? "default" : "outline"}
                        >
                          {link.openInApp ? (
                            <>
                              <Zap className="w-3 h-3 mr-1" />
                              LAUNCH_APP
                            </>
                          ) : (
                            <>
                              <ExternalLink className="w-3 h-3 mr-1" />
                              OPEN_EXTERNAL
                            </>
                          )}
                        </Button>
                      </div>

                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground font-mono">CONNECTION:</span>
                        <div className="flex items-center gap-2">
                          <div
                            className={`w-2 h-2 rounded-full ${
                              link.status === "ACTIVE"
                                ? "bg-emerald-400"
                                : link.status === "BETA"
                                  ? "bg-yellow-400"
                                  : "bg-gray-400"
                            } animate-pulse`}
                          ></div>
                          <span className="font-mono text-muted-foreground">
                            {link.openInApp ? "IN_APP" : "EXTERNAL"}
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
