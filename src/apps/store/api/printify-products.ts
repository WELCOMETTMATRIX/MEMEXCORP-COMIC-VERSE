// @ts-nocheck
import { NextResponse } from "@/lib/next-shims/server"

export const maxDuration = 30 // Allow streaming responses up to 30 seconds

export async function GET(req: Request) {
  const printifyApiToken = process.env.PRINTIFY_API_TOKEN
  const printifyShopId = process.env.PRINTIFY_SHOP_ID

  if (!printifyApiToken) {
    return NextResponse.json({ error: "Printify API token not configured." }, { status: 500 })
  }

  if (!printifyShopId) {
    return NextResponse.json({ error: "Printify Shop ID not configured." }, { status: 500 })
  }

  try {
    const response = await fetch(`https://api.printify.com/v1/shops/${printifyShopId}/products.json`, {
      headers: {
        Authorization: `Bearer ${printifyApiToken}`,
        "Content-Type": "application/json",
      },
    })

    if (!response.ok) {
      const errorData = await response.json()
      console.error("Printify API error:", errorData)
      return NextResponse.json(
        { error: "Failed to fetch products from Printify.", details: errorData },
        { status: response.status },
      )
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error("Error fetching Printify products:", error)
    return NextResponse.json({ error: "Failed to fetch Printify products." }, { status: 500 })
  }
}
