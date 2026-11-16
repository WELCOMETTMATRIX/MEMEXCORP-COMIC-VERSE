import { createFileRoute } from "@tanstack/react-router";
import Page from "@/apps/site/app/collection/page";
import { AppFrame } from "@/apps/frame";

export const Route = createFileRoute("/site/collection")({
  head: () => ({
    meta: [
      { title: "MEMEXCORP — Collection" },
      { name: "description", content: "MEMEXCORP collection page." },
      { property: "og:title", content: "MEMEXCORP — Collection" },
      { property: "og:description", content: "MEMEXCORP collection page." },
    ],
  }),
  component: RouteComponent,
});

function RouteComponent() {
  return <AppFrame kind="site"><Page /></AppFrame>;
}
