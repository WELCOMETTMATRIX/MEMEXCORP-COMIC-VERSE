// @ts-nocheck

import type React from "react"

import { ThirdwebProvider } from "thirdweb/react"
import { createThirdwebClient } from "thirdweb"

const client = createThirdwebClient({
  clientId: "88cefcee7eddef4c2b78e1e08c5395fd",
})

export function ThirdWebProvider({ children }: { children: React.ReactNode }) {
  return <ThirdwebProvider>{children}</ThirdwebProvider>
}
