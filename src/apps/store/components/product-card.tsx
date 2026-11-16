// @ts-nocheck
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Image from "@/lib/next-shims/image"
import Link from "@/lib/next-shims/link"

interface Product {
  id: string
  title: string
  description: string
  images: { src: string }[]
  variants: { price: string }[]
}

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const imageUrl = product.images?.[0]?.src || "/placeholder.svg?height=300&width=300"
  const price = product.variants?.[0]?.price
    ? `$${(Number.parseInt(product.variants[0].price) / 100).toFixed(2)}`
    : "N/A"

  return (
    <Card className="bg-[#1a1a1a] border border-[#cc0000] shadow-[0_0_8px_#cc0000] text-white flex flex-col h-full">
      <CardHeader className="p-0">
        <div className="relative w-full h-64">
          <Image
            src={imageUrl || "/placeholder.svg"}
            alt={product.title}
            layout="fill"
            objectFit="cover"
            className="rounded-t-lg"
          />
        </div>
      </CardHeader>
      <CardContent className="p-4 flex flex-col flex-grow">
        <CardTitle className="text-[#ff3333] text-xl font-bold mb-2 truncate">{product.title}</CardTitle>
        <CardDescription className="text-gray-400 text-sm mb-4 line-clamp-3 flex-grow">
          {product.description || "No description available."}
        </CardDescription>
        <div className="mt-auto">
          <p className="text-gray-300 text-lg font-bold mb-4">{price}</p>
          <Link
            href={`/store/${product.id}`} // Example link to a product detail page
            className="inline-flex items-center px-4 py-2 border border-[#ff3333] text-[#ff3333] font-bold hover:bg-[#ff3333] hover:text-black transition-colors relative group overflow-hidden text-sm"
            style={{
              clipPath: "polygon(10% 0, 90% 0, 100% 100%, 0% 100%)",
            }}
          >
            <span className="relative z-10">VIEW PRODUCT</span>
            <span className="absolute inset-0 bg-[#ff3333] opacity-0 group-hover:opacity-10 transition-opacity"></span>
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
