import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/opensea_/nfts")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const { GET } = await import("@/apps/store/api/opensea-nfts");
        return (GET as (req: Request) => Promise<Response>)(request);
      },
    },
  },
});
