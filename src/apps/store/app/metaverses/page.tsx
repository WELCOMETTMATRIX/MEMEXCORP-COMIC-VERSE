// @ts-nocheck

import Link from "@/lib/next-shims/link"
import { ChevronLeftIcon } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import Image from "@/lib/next-shims/image"
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/ui/carousel"

export default function MetaversesPage() {
  const metaverses = [
    {
      name: "MEMEXCORP ONCYBER",
      description: "Immerse yourself in our virtual headquarters and interactive experiences in Oncyber.",
      link: "https://oncyber.io/spaces/qyx3d6Ebq1KQYjB77BUn",
      image: "/placeholder.svg?height=200&width=300",
      type: "webview",
    },
    {
      name: "Dverso | MemexCorp",
      description: "Discover our presence in the Dverso metaverse.",
      link: "https://dverso.io/map/memexcorp?utm_source=copy_link&utm_medium=copy&utm_campaign=copy_link",
      image: "/placeholder.svg?height=200&width=300",
      type: "webview",
    },
  ]

  const externalMetaverseLinks = [
    {
      name: "X11 SPATIAL MEMEXCORP",
      description: "Explore our gallery and event spaces in Spatial. Opens in app.",
      link: "https://www.spatial.io/s/MEMEXCORP-6683c70491029b1ee6049d2a?share=6289288069321165031",
      image: "/placeholder.svg?height=150&width=250",
      type: "link",
    },
    {
      name: "MEMEXCORP ROOMFUL CASINO",
      description: "Visit our exclusive casino space in Roomful. Opens in app.",
      link: "https://share.roomful.co/room/w46f5b8f60m8v9",
      image: "/placeholder.svg?height=150&width=250",
      type: "link",
    },
    {
      name: "STORE MEMEXCORP META",
      description: "Shop for exclusive items in our virtual store within Roomful. Opens in app.",
      link: "https://share.roomful.co/room/6q9h3qkwtx8bzf",
      image: "/placeholder.svg?height=150&width=250",
      type: "link",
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

        <h1 className="text-[#ff3333] font-extrabold text-5xl md:text-6xl leading-none tracking-tighter mb-8 text-center">
          Explore Our Metaverses
        </h1>
        <p className="text-gray-400 text-center mb-12 max-w-3xl mx-auto">
          Step into the future with MEMEXCORP's presence across various metaverse platforms. Discover our virtual
          spaces, galleries, and interactive experiences.
        </p>
      </div>

      {/* Carousel for Webview Metaverses */}
      {metaverses.length > 0 && (
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <h2 className="text-[#ff3333] font-bold text-3xl md:text-4xl leading-none tracking-tighter mb-8 text-center">
            Immersive Web Experiences
          </h2>
          <Carousel className="w-full">
            <CarouselContent>
              {metaverses.map((metaverse, index) => (
                <CarouselItem key={index} className="basis-full">
                  <Card className="bg-[#1a1a1a] border border-[#cc0000] shadow-[0_0_8px_#cc0000] text-white flex flex-col h-full">
                    <CardHeader className="p-4 pb-0">
                      <CardTitle className="text-[#ff3333] text-2xl font-bold">{metaverse.name}</CardTitle>
                      <CardDescription className="text-gray-400">{metaverse.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="p-4 flex flex-col flex-grow">
                      <div className="relative w-full h-[80vh] mb-4 neon-border rounded-lg overflow-hidden">
                        <iframe
                          src={metaverse.link}
                          title={`MEMEXCORP ${metaverse.name} Webview`}
                          className="absolute inset-0 w-full h-full border-0"
                          allowFullScreen
                        ></iframe>
                      </div>
                      <Link
                        href={metaverse.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center px-4 py-2 border border-[#ff3333] text-[#ff3333] font-bold hover:bg-[#ff3333] hover:text-black transition-colors relative group overflow-hidden mt-auto"
                        style={{
                          clipPath: "polygon(10% 0, 90% 0, 100% 100%, 0% 100%)",
                        }}
                      >
                        <span className="relative z-10">VISIT PAGE</span>
                        <span className="absolute inset-0 bg-[#ff3333] opacity-0 group-hover:opacity-10 transition-opacity"></span>
                      </Link>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 z-20" />
            <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 z-20" />
          </Carousel>
        </div>
      )}

      {/* Grid for External Metaverse Links */}
      {externalMetaverseLinks.length > 0 && (
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-[#ff3333] font-bold text-3xl md:text-4xl leading-none tracking-tighter mb-8 text-center">
            External Metaverse Apps
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {externalMetaverseLinks.map((metaverse, index) => (
              <Card
                key={index}
                className="bg-[#1a1a1a] border border-[#cc0000] shadow-[0_0_8px_#cc0000] text-white flex flex-col h-full"
              >
                <CardHeader className="p-4 pb-0">
                  <Image
                    src={metaverse.image || "/placeholder.svg"}
                    alt={metaverse.name}
                    width={250}
                    height={150}
                    className="w-full h-36 object-cover rounded-t-lg mb-4"
                  />
                  <CardTitle className="text-[#ff3333] text-xl font-bold">{metaverse.name}</CardTitle>
                  <CardDescription className="text-gray-400">{metaverse.description}</CardDescription>
                </CardHeader>
                <CardContent className="p-4 flex flex-col flex-grow">
                  <Link
                    href={metaverse.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-4 py-2 border border-[#ff3333] text-[#ff3333] font-bold hover:bg-[#ff3333] hover:text-black transition-colors relative group overflow-hidden mt-auto"
                    style={{
                      clipPath: "polygon(10% 0, 90% 0, 100% 100%, 0% 100%)",
                    }}
                  >
                    <span className="relative z-10">VISIT PAGE</span>
                    <span className="absolute inset-0 bg-[#ff3333] opacity-0 group-hover:opacity-10 transition-opacity"></span>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
