import { createFileRoute } from "@tanstack/react-router";
import Page from "@/apps/site/app/store/page";
import { AppFrame } from "@/apps/frame";

export const Route = createFileRoute("/site/store")({
  head: () => ({
    meta: [
      { title: "MEMEXCORP — Store" },
      { name: "description", content: "MEMEXCORP store page." },
      { property: "og:title", content: "MEMEXCORP — Store" },
      { property: "og:description", content: "MEMEXCORP store page." },
    ],
  }),
  component: RouteComponent,
});

function RouteComponent() {
  return <AppFrame kind="site"><Page /></AppFrame>;
}
