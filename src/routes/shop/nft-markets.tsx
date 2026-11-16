import { createFileRoute } from "@tanstack/react-router";
import Page from "@/apps/store/app/nft-markets/page";
import { AppFrame } from "@/apps/frame";

export const Route = createFileRoute("/shop/nft-markets")({
  head: () => ({
    meta: [
      { title: "MEMEXCORP Store — nft markets" },
      { name: "description", content: "MEMEXCORP store nft markets page." },
      { property: "og:title", content: "MEMEXCORP Store — nft markets" },
      { property: "og:description", content: "MEMEXCORP store nft markets page." },
    ],
  }),
  component: RouteComponent,
});

function RouteComponent() {
  return <AppFrame kind="store"><Page /></AppFrame>;
}
