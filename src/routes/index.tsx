import { createFileRoute } from "@tanstack/react-router";
import { ComicBook } from "@/components/ComicBook";
import { ComicRoadmap } from "@/components/ComicRoadmap";
import { UniverseNav } from "@/components/UniverseNav";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MEMEX CORP — The Mars Chronicles | 3D NFT Comic" },
      { name: "description", content: "Explore the MEMEX CORP comic and mission roadmap: launched on Polygon in 2023, now in Q4 2026." },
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
      <ComicRoadmap />
      <UniverseNav />
    </main>
  );
}
