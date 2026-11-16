import { createFileRoute } from "@tanstack/react-router";
import Page from "@/apps/dapp/app/page";
import { AppFrame } from "@/apps/frame";

export const Route = createFileRoute("/dapp")({
  head: () => ({
    meta: [
      { title: "MEMEXCORP — NFT Gallery dApp" },
      { name: "description", content: "Connect your wallet and explore the MEMEXCORP NFT gallery on Polygon." },
      { property: "og:title", content: "MEMEXCORP — NFT Gallery dApp" },
      { property: "og:description", content: "Connect your wallet and explore the MEMEXCORP NFT gallery on Polygon." },
    ],
  }),
  component: RouteComponent,
});

function RouteComponent() {
  return <AppFrame kind="dapp"><Page /></AppFrame>;
}
