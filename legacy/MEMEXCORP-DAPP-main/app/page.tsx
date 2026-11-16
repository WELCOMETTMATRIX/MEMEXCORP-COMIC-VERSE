import { GalleryHeader } from "@/components/gallery-header"
import { NFTGallery } from "@/components/nft-gallery"
import { GalleryNavigation } from "@/components/gallery-navigation"
import { GalleryFooter } from "@/components/gallery-footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <GalleryHeader />
      <GalleryNavigation />
      <NFTGallery />
      <GalleryFooter />
    </main>
  )
}
