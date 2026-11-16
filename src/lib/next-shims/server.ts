// Compatibility shim for next/server so original API handlers run as server routes.
export const NextResponse = { json: (body: unknown, init?: ResponseInit) => Response.json(body, init) };
