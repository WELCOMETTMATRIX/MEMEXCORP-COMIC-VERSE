import { createFileRoute } from "@tanstack/react-router";
import Page from "@/apps/store/app/nft-discounts/page";
import { AppFrame } from "@/apps/frame";

export const Route = createFileRoute("/shop/nft-discounts")({
  head: () => ({
    meta: [
      { title: "MEMEXCORP Store — nft discounts" },
      { name: "description", content: "MEMEXCORP store nft discounts page." },
      { property: "og:title", content: "MEMEXCORP Store — nft discounts" },
      { property: "og:description", content: "MEMEXCORP store nft discounts page." },
    ],
  }),
  component: RouteComponent,
});

function RouteComponent() {
  return <AppFrame kind="store"><Page /></AppFrame>;
}
