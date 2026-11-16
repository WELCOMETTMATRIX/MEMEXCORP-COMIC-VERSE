"use client"

import * as React from "react"
import {
  ChartContainer as RechartsChartContainer,
  type ChartContainerProps as RechartsChartContainerProps,
} from "@tremor/react"

import { cn } from "@/lib/utils"

const ChartContainer = React.forwardRef<HTMLDivElement, RechartsChartContainerProps>(({ className, ...props }, ref) => (
  <RechartsChartContainer ref={ref} className={cn("flex aspect-video w-full", className)} {...props} />
))
ChartContainer.displayName = "ChartContainer"

export { ChartContainer }
