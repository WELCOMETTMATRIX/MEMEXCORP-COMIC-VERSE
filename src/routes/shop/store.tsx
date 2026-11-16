import { createFileRoute } from "@tanstack/react-router";
import Page from "@/apps/store/app/store/page";
import { AppFrame } from "@/apps/frame";

export const Route = createFileRoute("/shop/store")({
  head: () => ({
    meta: [
      { title: "MEMEXCORP Store — store" },
      { name: "description", content: "MEMEXCORP store store page." },
      { property: "og:title", content: "MEMEXCORP Store — store" },
      { property: "og:description", content: "MEMEXCORP store store page." },
    ],
  }),
  component: RouteComponent,
});

function RouteComponent() {
  return <AppFrame kind="store"><Page /></AppFrame>;
}
