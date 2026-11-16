import { createFileRoute } from "@tanstack/react-router";
import Page from "@/apps/site/app/roadmap/page";
import { AppFrame } from "@/apps/frame";

export const Route = createFileRoute("/site/roadmap")({
  head: () => ({
    meta: [
      { title: "MEMEXCORP — Roadmap" },
      { name: "description", content: "MEMEXCORP roadmap page." },
      { property: "og:title", content: "MEMEXCORP — Roadmap" },
      { property: "og:description", content: "MEMEXCORP roadmap page." },
    ],
  }),
  component: RouteComponent,
});

function RouteComponent() {
  return <AppFrame kind="site"><Page /></AppFrame>;
}
