import { createFileRoute } from "@tanstack/react-router";
import { ComicBook } from "@/components/ComicBook";
import { CONTRACT } from "@/lib/story";
import { ArrowUpRight, Hexagon } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MEMEX CORP — The Mars Chronicles | 3D NFT Comic" },
      { name: "description", content: "Flip through the MEMEX CORP NFT collection on Polygon as an interactive 3D comic book." },
      { property: "og:title", content: "MEMEX CORP — The Mars Chronicles" },
      { property: "og:description", content: "An interactive 3D comic book of the MEMEX CORP NFTs on Polygon." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="comic-site min-h-screen">
      <header className="site-nav mx-auto flex max-w-[1440px] items-center justify-between gap-4 border-b border-border px-5 py-5 md:px-10">
        <a href="/" className="flex items-center gap-3" aria-label="MEMEX CORP home">
          <span className="brand-mark font-display">M</span>
          <span className="font-display text-2xl">MEMEX CORP<span className="ml-2 text-primary">®</span></span>
        </a>
        <div className="flex items-center gap-5">
          <span className="hidden items-center gap-2 text-xs text-muted-foreground sm:flex"><Hexagon size={14} className="text-accent" /> POLYGON EDITION</span>
          <Button variant="ghost" asChild className="text-xs"><a href={`https://opensea.io/assets/matic/${CONTRACT}`} target="_blank" rel="noreferrer">Collection <ArrowUpRight /></a></Button>
        </div>
      </header>
      <ComicBook />
      <footer className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-3 border-t border-border px-5 py-5 text-[11px] text-muted-foreground md:px-10">
        <span>MEMEX CORP · THE MARS CHRONICLES</span>
        <span>A story written in blocks. An archive that lives on.</span>
      </footer>
    </main>
  );
}
