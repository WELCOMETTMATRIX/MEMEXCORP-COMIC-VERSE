import { createFileRoute } from "@tanstack/react-router";
import Page from "@/apps/site/app/metaverse/page";
import { AppFrame } from "@/apps/frame";

export const Route = createFileRoute("/site/metaverse")({
  head: () => ({
    meta: [
      { title: "MEMEXCORP — Metaverse" },
      { name: "description", content: "MEMEXCORP metaverse page." },
      { property: "og:title", content: "MEMEXCORP — Metaverse" },
      { property: "og:description", content: "MEMEXCORP metaverse page." },
    ],
  }),
  component: RouteComponent,
});

function RouteComponent() {
  return <AppFrame kind="site"><Page /></AppFrame>;
}
