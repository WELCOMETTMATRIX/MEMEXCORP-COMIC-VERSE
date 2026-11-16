import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/opensea")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const { GET } = await import("@/apps/site/api/opensea");
        return (GET as (req: Request) => Promise<Response>)(request);
      },
    },
  },
});
