// @ts-nocheck
import Link from "@/lib/next-shims/link"
import { ChevronLeftIcon } from "lucide-react"

export default function AboutUsPage() {
  return (
    <div className="min-h-screen bg-[#121212] relative overflow-hidden text-white py-12 px-8">
      {/* Red glow border effect */}
      <div className="absolute inset-0 border-[1px] border-[#cc0000] shadow-[0_0_10px_#cc0000] m-8 pointer-events-none"></div>

      {/* Corner brackets */}
      <div className="absolute top-6 left-6 w-12 h-12 border-t-2 border-l-2 border-[#cc0000] shadow-[0_0_3px_#cc0000] pointer-events-none"></div>
      <div className="absolute top-6 right-6 w-12 h-12 border-t-2 border-r-2 border-[#cc0000] shadow-[0_0_3px_#cc0000] pointer-events-none"></div>
      <div className="absolute bottom-6 left-6 w-12 h-12 border-b-2 border-l-2 border-[#cc0000] shadow-[0_0_3px_#cc0000] pointer-events-none"></div>
      <div className="absolute bottom-6 right-6 w-12 h-12 border-b-2 border-r-2 border-[#cc0000] shadow-[0_0_3px_#cc0000] pointer-events-none"></div>

      <div className="relative z-10 max-w-4xl mx-auto">
        <Link href="/shop/shop" className="flex items-center text-[#ff3333] hover:text-white transition-colors mb-8">
          <ChevronLeftIcon className="w-5 h-5 mr-2" />
          Back to Home
        </Link>

        <h1 className="text-[#ff3333] font-extrabold text-5xl md:text-6xl leading-none tracking-tighter mb-8 text-center">
          About MEMEXCORP
        </h1>
        <p className="text-gray-400 text-lg mb-6">
          MEMEXCORP is at the forefront of digital innovation, blending the physical and virtual worlds through unique
          products and cutting-edge NFT collections. We believe in empowering our community with exclusive access and
          benefits, bridging the gap between digital ownership and real-world utility.
        </p>
        <p className="text-gray-400 text-lg mb-6">
          Our journey began with a vision to create a decentralized ecosystem where creativity thrives and digital
          assets hold tangible value. We are passionate about the metaverse, blockchain technology, and the endless
          possibilities they offer for connection, commerce, and culture.
        </p>
        <p className="text-gray-400 text-lg mb-6">
          Through our Printify store, we offer high-quality merchandise that reflects our brand's aesthetic and values.
          Each product is designed to resonate with our community, allowing you to carry a piece of the MEMEXCORP
          universe with you.
        </p>
        <p className="text-gray-400 text-lg mb-6">
          Our NFT collections, including MEMEXCORP, EVILDOGES, DRIPPINGDOGES, and SPACEGEMS, are more than just digital
          art; they are keys to unlocking exclusive experiences, discounts, and future opportunities within our
          expanding ecosystem. We are committed to rewarding our loyal holders and building a vibrant, engaged
          community.
        </p>
        <p className="text-gray-400 text-lg mb-6">
          Join us as we continue to explore the frontiers of digital ownership and create a future where your digital
          identity and assets open new doors.
        </p>
        <div className="text-center mt-12">
          <Link
            href="/shop/store"
            className="px-8 py-3 border border-[#cc0000] text-[#ff3333] font-bold hover:bg-[#cc0000] hover:bg-opacity-10 transition-all relative group overflow-hidden"
            style={{
              clipPath: "polygon(10% 0, 90% 0, 100% 100%, 0% 100%)",
            }}
          >
            <span className="relative z-10">EXPLORE OUR STORE</span>
            <span className="absolute inset-0 bg-[#cc0000] opacity-0 group-hover:opacity-10 transition-opacity"></span>
          </Link>
        </div>
      </div>
    </div>
  )
}
