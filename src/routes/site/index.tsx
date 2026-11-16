import { createFileRoute } from "@tanstack/react-router";
import Page from "@/apps/site/app/page";
import { AppFrame } from "@/apps/frame";

export const Route = createFileRoute("/site/")({
  head: () => ({
    meta: [
      { title: "MEMEXCORP — Official Site" },
      { name: "description", content: "The MEMEXCORP universe: meme dogs, Mars missions and NFTs on Polygon." },
      { property: "og:title", content: "MEMEXCORP — Official Site" },
      { property: "og:description", content: "The MEMEXCORP universe: meme dogs, Mars missions and NFTs on Polygon." },
    ],
  }),
  component: RouteComponent,
});

function RouteComponent() {
  return <AppFrame kind="site"><Page /></AppFrame>;
}
