import { createFileRoute } from "@tanstack/react-router";
import Page from "@/apps/site/app/marketplaces/page";
import { AppFrame } from "@/apps/frame";

export const Route = createFileRoute("/site/marketplaces")({
  head: () => ({
    meta: [
      { title: "MEMEXCORP — Marketplaces" },
      { name: "description", content: "MEMEXCORP marketplaces page." },
      { property: "og:title", content: "MEMEXCORP — Marketplaces" },
      { property: "og:description", content: "MEMEXCORP marketplaces page." },
    ],
  }),
  component: RouteComponent,
});

function RouteComponent() {
  return <AppFrame kind="site"><Page /></AppFrame>;
}
