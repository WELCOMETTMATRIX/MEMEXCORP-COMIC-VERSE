// @ts-nocheck
import { NextResponse } from "@/lib/next-shims/server"

export async function GET() {
  try {
    const response = await fetch("https://api.opensea.io/api/v2/collection/memexcorp/nfts?limit=50", {
      headers: {
        "X-API-KEY": process.env.OPENSEA_API_KEY ?? "115c9baafd674dcfa3f4c72714f6433a",
      },
      next: { revalidate: 300 }, // Cache for 5 minutes
    })

    if (!response.ok) {
      throw new Error("OpenSea API request failed")
    }

    const data = await response.json()

    return NextResponse.json({ nfts: data.nfts || [] })
  } catch (error) {
    console.error("Error fetching from OpenSea:", error)
    return NextResponse.json({ error: "Failed to fetch NFTs", nfts: [] }, { status: 500 })
  }
}
