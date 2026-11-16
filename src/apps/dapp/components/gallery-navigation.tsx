// @ts-nocheck

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Filter, Grid, List, SortAsc } from "lucide-react"

const collections = [
  { name: "All", count: 144, active: true },
  { name: "MEMEXCORP", count: 144, active: false },
  { name: "Space Gems", count: 0, active: false },
  { name: "Evil Doges", count: 0, active: false },
  { name: "Dripping Doges", count: 0, active: false },
]

export function GalleryNavigation() {
  const [activeCollection, setActiveCollection] = useState("All")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")

  return (
    <nav className="border-b border-border bg-card">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Collection Filters */}
          <div className="flex items-center gap-2 overflow-x-auto">
            {collections.map((collection) => (
              <Button
                key={collection.name}
                variant={activeCollection === collection.name ? "default" : "ghost"}
                size="sm"
                onClick={() => setActiveCollection(collection.name)}
                className="whitespace-nowrap"
              >
                {collection.name}
                <Badge variant="secondary" className="ml-2 text-xs">
                  {collection.count}
                </Badge>
              </Button>
            ))}
          </div>

          {/* View Controls */}
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
            <Button variant="ghost" size="sm">
              <SortAsc className="w-4 h-4 mr-2" />
              Sort
            </Button>
            <div className="flex border border-border rounded-lg">
              <Button
                variant={viewMode === "grid" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("grid")}
                className="rounded-r-none"
              >
                <Grid className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("list")}
                className="rounded-l-none"
              >
                <List className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}
