import { createFileRoute } from "@tanstack/react-router";
import Page from "@/apps/store/app/page";
import { AppFrame } from "@/apps/frame";

export const Route = createFileRoute("/shop/")({
  head: () => ({
    meta: [
      { title: "MEMEXCORP Store" },
      { name: "description", content: "Official MEMEXCORP store for merch and NFT collections." },
      { property: "og:title", content: "MEMEXCORP Store" },
      { property: "og:description", content: "Official MEMEXCORP store for merch and NFT collections." },
    ],
  }),
  component: RouteComponent,
});

function RouteComponent() {
  return <AppFrame kind="store"><Page /></AppFrame>;
}
