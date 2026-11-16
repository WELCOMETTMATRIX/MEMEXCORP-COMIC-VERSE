import { createFileRoute } from "@tanstack/react-router";
import { ComicBook } from "@/components/ComicBook";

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
      <ComicBook />
    </main>
  );
}
