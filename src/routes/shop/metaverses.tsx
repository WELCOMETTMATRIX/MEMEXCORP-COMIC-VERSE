import { createFileRoute } from "@tanstack/react-router";
import Page from "@/apps/store/app/metaverses/page";
import { AppFrame } from "@/apps/frame";

export const Route = createFileRoute("/shop/metaverses")({
  head: () => ({
    meta: [
      { title: "MEMEXCORP Store — metaverses" },
      { name: "description", content: "MEMEXCORP store metaverses page." },
      { property: "og:title", content: "MEMEXCORP Store — metaverses" },
      { property: "og:description", content: "MEMEXCORP store metaverses page." },
    ],
  }),
  component: RouteComponent,
});

function RouteComponent() {
  return <AppFrame kind="store"><Page /></AppFrame>;
}
