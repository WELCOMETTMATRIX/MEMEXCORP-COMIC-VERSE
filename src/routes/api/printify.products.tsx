import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/printify/products")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const { GET } = await import("@/apps/store/api/printify-products");
        return (GET as (req: Request) => Promise<Response>)(request);
      },
    },
  },
});
