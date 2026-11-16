import { createFileRoute } from "@tanstack/react-router";
import Page from "@/apps/site/app/about/page";
import { AppFrame } from "@/apps/frame";

export const Route = createFileRoute("/site/about")({
  head: () => ({
    meta: [
      { title: "MEMEXCORP — About" },
      { name: "description", content: "MEMEXCORP about page." },
      { property: "og:title", content: "MEMEXCORP — About" },
      { property: "og:description", content: "MEMEXCORP about page." },
    ],
  }),
  component: RouteComponent,
});

function RouteComponent() {
  return <AppFrame kind="site"><Page /></AppFrame>;
}
