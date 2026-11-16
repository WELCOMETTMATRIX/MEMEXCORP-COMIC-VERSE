import { createFileRoute } from "@tanstack/react-router";
import Page from "@/apps/store/app/about-us/page";
import { AppFrame } from "@/apps/frame";

export const Route = createFileRoute("/shop/about-us")({
  head: () => ({
    meta: [
      { title: "MEMEXCORP Store — about us" },
      { name: "description", content: "MEMEXCORP store about us page." },
      { property: "og:title", content: "MEMEXCORP Store — about us" },
      { property: "og:description", content: "MEMEXCORP store about us page." },
    ],
  }),
  component: RouteComponent,
});

function RouteComponent() {
  return <AppFrame kind="store"><Page /></AppFrame>;
}
