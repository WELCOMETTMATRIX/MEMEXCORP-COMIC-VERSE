// @ts-nocheck
import Link from "@/lib/next-shims/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRightIcon } from "lucide-react"
import Image from "@/lib/next-shims/image"

export default function MemexcorpStore() {
  return (
    <div className="min-h-screen bg-[#121212] relative overflow-hidden text-white">
      {/* Red glow border effect */}
      <div className="absolute inset-0 border-[1px] border-[#cc0000] shadow-[0_0_10px_#cc0000] m-8 pointer-events-none"></div>

      {/* Corner brackets */}
      <div className="absolute top-6 left-6 w-12 h-12 border-t-2 border-l-2 border-[#cc0000] shadow-[0_0_3px_#cc0000] pointer-events-none"></div>
      <div className="absolute top-6 right-6 w-12 h-12 border-t-2 border-r-2 border-[#cc0000] shadow-[0_0_3px_#cc0000] pointer-events-none"></div>
      <div className="absolute bottom-6 left-6 w-12 h-12 border-b-2 border-l-2 border-[#cc0000] shadow-[0_0_3px_#cc0000] pointer-events-none"></div>
      <div className="absolute bottom-6 right-6 w-12 h-12 border-b-2 border-r-2 border-[#cc0000] shadow-[0_0_3px_#cc0000] pointer-events-none"></div>

      {/* Header */}
      <header className="relative z-10 flex justify-between items-center p-8 max-w-7xl mx-auto">
        <div className="flex items-center space-x-4">
          <Image
            src="/placeholder-logo.png"
            alt="MEMEXCORP Logo"
            width={50}
            height={50}
            className="rounded-full border border-[#ff3333] shadow-[0_0_8px_#ff3333]"
          />
          <span className="text-3xl font-extrabold neon-text">MEMEXCORP</span>
        </div>
        <nav className="space-x-6">
          <Link href="/shop/store" className="header-link">
            STORE
          </Link>
          <Link href="/shop/metaverses" className="header-link">
            METAVERSES
          </Link>
          <Link href="/shop/nft-markets" className="header-link">
            NFT MARKETS
          </Link>
          <Link href="/shop/nft-discounts" className="header-link">
            NFT DISCOUNTS
          </Link>
          <Link href="/shop/about-us" className="header-link">
            ABOUT US
          </Link>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-160px)] px-4 text-center">
        <h1 className="text-6xl md:text-8xl font-extrabold leading-none tracking-tighter mb-6 neon-text">
          THE FUTURE IS NOW
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-3xl">
          Dive into the MEMEXCORP universe. Explore exclusive Printify products, cutting-edge NFT collections, and
          immersive metaverse experiences.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/shop/store">
            <Button
              className="px-8 py-3 text-lg font-bold bg-[#ff3333] text-black rounded-none shadow-[0_0_15px_#ff3333] hover:bg-[#cc0000] transition-all relative group overflow-hidden"
              style={{
                clipPath: "polygon(10% 0, 90% 0, 100% 100%, 0% 100%)",
              }}
            >
              <span className="relative z-10">SHOP NOW</span>
              <span className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity"></span>
            </Button>
          </Link>
          <Link href="/shop/nft-discounts">
            <Button
              variant="outline"
              className="px-8 py-3 text-lg font-bold border-2 border-[#ff3333] text-[#ff3333] rounded-none shadow-[0_0_15px_#ff3333] hover:bg-[#ff3333] hover:text-black transition-all relative group overflow-hidden bg-transparent"
              style={{
                clipPath: "polygon(10% 0, 90% 0, 100% 100%, 0% 100%)",
              }}
            >
              <span className="relative z-10">NFT BENEFITS</span>
              <span className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity"></span>
            </Button>
          </Link>
        </div>
      </main>

      {/* Featured Sections */}
      <section className="relative z-10 max-w-7xl mx-auto py-16 px-8 grid grid-cols-1 md:grid-cols-2 gap-12">
        <Card className="bg-[#1a1a1a] border border-[#cc0000] shadow-[0_0_8px_#cc0000] text-white">
          <CardHeader>
            <CardTitle className="text-[#ff3333] text-3xl font-bold">Exclusive Merchandise</CardTitle>
            <CardDescription className="text-gray-400">
              Discover unique apparel, accessories, and collectibles.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-gray-300 mb-6">
              Our Printify store offers high-quality, custom-designed products that let you showcase your MEMEXCORP
              pride. From limited edition drops to everyday essentials, find something special.
            </p>
            <Link href="/shop/store" className="inline-flex items-center text-[#ff3333] hover:text-white transition-colors">
              Explore Store <ArrowRightIcon className="ml-2 w-5 h-5" />
            </Link>
          </CardContent>
        </Card>

        <Card className="bg-[#1a1a1a] border border-[#cc0000] shadow-[0_0_8px_#cc0000] text-white">
          <CardHeader>
            <CardTitle className="text-[#ff3333] text-3xl font-bold">Digital Collectibles</CardTitle>
            <CardDescription className="text-gray-400">
              Own a piece of the future with our rare NFT collections.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-gray-300 mb-6">
              Dive into the world of MEMEXCORP NFTs. Each digital asset offers unique utility, community access, and
              potential future benefits.
            </p>
            <Link
              href="/shop/nft-discounts"
              className="inline-flex items-center text-[#ff3333] hover:text-white transition-colors"
            >
              View Collections <ArrowRightIcon className="ml-2 w-5 h-5" />
            </Link>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="relative z-10 text-center py-8 px-4 text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} MEMEXCORP. All rights reserved.</p>
        <div className="flex justify-center space-x-4 mt-2">
          <Link href="#" className="hover:text-[#ff3333] transition-colors">
            Privacy Policy
          </Link>
          <Link href="#" className="hover:text-[#ff3333] transition-colors">
            Terms of Service
          </Link>
        </div>
      </footer>
    </div>
  )
}
