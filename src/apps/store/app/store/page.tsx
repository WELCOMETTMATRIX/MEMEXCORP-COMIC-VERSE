// @ts-nocheck

import { useEffect, useState } from "react"
import { ProductCard } from "@/apps/store/components/product-card"
import Link from "@/lib/next-shims/link"
import { ChevronLeftIcon } from "lucide-react"

interface Product {
  id: string
  title: string
  description: string
  images: { src: string }[]
  variants: { price: string }[]
}

export default function StorePage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("/api/printify/products")
        if (!response.ok) {
          const errorData = await response.json()
          throw new Error(errorData.error || `HTTP error! status: ${response.status}`)
        }
        const data = await response.json()
        setProducts(data.data) // Printify API returns products in a 'data' array
      } catch (err: any) {
        setError(err.message)
        console.error("Error fetching Printify products:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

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
          MEMEXCORP Store
        </h1>
        <p className="text-gray-400 text-center mb-12 max-w-3xl mx-auto">
          Discover exclusive merchandise and unique products from the MEMEXCORP universe.
        </p>

        {loading ? (
          <div className="text-gray-400 text-center text-lg">Loading products...</div>
        ) : error ? (
          <div className="text-red-500 text-center text-lg font-bold">Error: {error}</div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-gray-400 text-center text-lg">No products found.</div>
        )}
      </div>
    </div>
  )
}
