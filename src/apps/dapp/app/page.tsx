// @ts-nocheck
import { GalleryHeader } from "@/apps/dapp/components/gallery-header"
import { NFTGallery } from "@/apps/dapp/components/nft-gallery"
import { GalleryNavigation } from "@/apps/dapp/components/gallery-navigation"
import { GalleryFooter } from "@/apps/dapp/components/gallery-footer"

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
