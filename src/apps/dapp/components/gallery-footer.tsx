// @ts-nocheck

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Globe } from "lucide-react"

const inAppUrls = [
  {
    name: "MEMEXCORP Nexus",
    url: "https://memex-nexus-verse-48.lovable.app",
    description: "Main hub and portal",
    category: "Hub",
  },
  {
    name: "NFT Hero Section",
    url: "https://v0-landing-nft-hero-section-u6.vercel.app",
    description: "Landing showcase",
    category: "Landing",
  },
]

const externalUrls = [
  {
    name: "MEMEXCORP Map",
    url: "https://dverso.io/map/memexcorp?utm_source=copy_link&utm_medium=copy&utm_campaign=copy_link",
    description: "Virtual world exploration",
    category: "Metaverse",
  },
  {
    name: "XCORP Map",
    url: "https://dverso.io/map/xcorp-1?utm_source=copy_link&utm_medium=copy&utm_campaign=copy_link",
    description: "Extended universe",
    category: "Metaverse",
  },
  {
    name: "MEMEXCORP Office",
    url: "https://vrland.io/7OTVA3/MEMEXCORP-OFFICE",
    description: "Virtual headquarters",
    category: "VR",
  },
  {
    name: "Space Gems Collab",
    url: "https://oncyber.io/spaces/M0cnvrow1tcaxKmuoALd",
    description: "Collaborative space",
    category: "Gallery",
  },
  {
    name: "Art Creators Showcase",
    url: "https://oncyber.io/spaces/6uSYxwu96qSTUS8dFsCY",
    description: "Artist collaborations",
    category: "Gallery",
  },
  {
    name: "Art Room",
    url: "https://oncyber.io/spaces/qyx3d6Ebq1KQYjB77BUn",
    description: "Digital art space",
    category: "Gallery",
  },
  {
    name: "Art Collab Showcase 2.0",
    url: "https://oncyber.io/memexcorpstore?coords=0.51x1.97x-12.80x1.55",
    description: "Enhanced gallery",
    category: "Gallery",
  },
]

const marketplaces = [
  {
    name: "Rarible",
    url: "https://memexcorp.x.rarible.com/",
    description: "Primary marketplace",
  },
  {
    name: "Magic Eden",
    url: "https://magiceden.us/collections/polygon/memexcorp",
    description: "Polygon marketplace",
  },
  {
    name: "AtomicHub",
    url: "https://atomichub.io/explorer/collection-id/polygon-mainnet/MEMEXCORP_ae850c13-fa59-c765-feb2-9bb73b0ddafe",
    description: "NFT explorer",
  },
  {
    name: "Rarible Collection",
    url: "https://rarible.com/collection/polygon/0xa41992ad661e48c06931493e94f25816c3f1b4dd/items",
    description: "Full collection",
  },
  {
    name: "LootEx",
    url: "https://lootex.io/collections/matic:0xa41992ad661e48c06931493e94f25816c3f1b4dd",
    description: "Gaming marketplace",
  },
  {
    name: "OKX NFT",
    url: "https://web3.okx.com/es-la/nft/collection/polygon/memexcorp",
    description: "Exchange marketplace",
  },
]

const roomfulSpaces = [
  {
    name: "Store",
    url: "https://beta.roomful.net/auth?callback=room%2F6q9h3qkwtx8bzf",
    description: "Virtual store",
  },
  {
    name: "Island",
    url: "https://beta.roomful.net/auth?callback=room/t2zt3knr8zk8vk",
    description: "Island experience",
  },
  {
    name: "Club",
    url: "https://beta.roomful.net/auth?callback=room/bk6gnxn7k5h599",
    description: "Community club",
  },
  {
    name: "Relax Room",
    url: "https://beta.roomful.net/auth?callback=room%2F3dpvhq0vqhskzt",
    description: "Chill space",
  },
  {
    name: "Conference Room",
    url: "https://beta.roomful.net/auth?callback=room/s6s1q514r7mgzq",
    description: "Meeting space",
  },
  {
    name: "Webinar",
    url: "https://beta.roomful.net/auth?callback=room/v85vq9sw88k19m",
    description: "Event space",
  },
  {
    name: "News",
    url: "https://beta.roomful.net/auth?callback=room%2Fw46f5b8f60m8v9",
    description: "News hub",
  },
  {
    name: "Casino",
    url: "https://beta.roomful.net/auth?callback=room%2F937z2c6tsf6p49",
    description: "Gaming space",
  },
]

export function GalleryFooter() {
  const handleUrlClick = (url: string, isInApp: boolean) => {
    if (isInApp) {
      // Open in same tab for in-app URLs
      window.location.href = url
    } else {
      // Open in new tab for external URLs
      window.open(url, "_blank", "noopener,noreferrer")
    }
  }

  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* In-App Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">MEMEXCORP Hub</h3>
            <div className="space-y-3">
              {inAppUrls.map((link) => (
                <div key={link.name}>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleUrlClick(link.url, true)}
                    className="justify-start p-0 h-auto text-left"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <Globe className="w-3 h-3" />
                        <span className="text-sm font-medium">{link.name}</span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">{link.description}</p>
                    </div>
                  </Button>
                </div>
              ))}
            </div>
          </div>

          {/* External Experiences */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Experiences</h3>
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {externalUrls.slice(0, 6).map((link) => (
                <div key={link.name}>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleUrlClick(link.url, false)}
                    className="justify-start p-0 h-auto text-left"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <ExternalLink className="w-3 h-3" />
                        <span className="text-sm font-medium">{link.name}</span>
                        <Badge variant="outline" className="text-xs">
                          {link.category}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">{link.description}</p>
                    </div>
                  </Button>
                </div>
              ))}
            </div>
          </div>

          {/* Marketplaces */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Marketplaces</h3>
            <div className="space-y-3">
              {marketplaces.slice(0, 6).map((marketplace) => (
                <div key={marketplace.name}>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleUrlClick(marketplace.url, false)}
                    className="justify-start p-0 h-auto text-left"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <ExternalLink className="w-3 h-3" />
                        <span className="text-sm font-medium">{marketplace.name}</span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">{marketplace.description}</p>
                    </div>
                  </Button>
                </div>
              ))}
            </div>
          </div>

          {/* Roomful Spaces */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Virtual Spaces</h3>
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {roomfulSpaces.map((space) => (
                <div key={space.name}>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleUrlClick(space.url, false)}
                    className="justify-start p-0 h-auto text-left"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <ExternalLink className="w-3 h-3" />
                        <span className="text-sm font-medium">{space.name}</span>
                        <Badge variant="outline" className="text-xs">
                          Roomful
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">{space.description}</p>
                    </div>
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <img src="/favicon.ico" alt="MEMEXCORP" className="w-8 h-8" />
            <div>
              <p className="text-sm font-medium text-foreground">MEMEXCORP</p>
              <p className="text-xs text-muted-foreground">Digital Art Collection on Polygon</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Badge variant="outline">Contract: 0xa41992...C3f1b4dD</Badge>
            <Badge variant="outline">ERC-1155</Badge>
            <Badge variant="outline">Polygon Network</Badge>
          </div>
        </div>
      </div>
    </footer>
  )
}
