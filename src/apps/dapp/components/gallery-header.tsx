// @ts-nocheck

import { createThirdwebClient } from "thirdweb"
import { ConnectButton } from "thirdweb/react"
import { createWallet } from "thirdweb/wallets"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Search, Menu, Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

const client = createThirdwebClient({
  clientId: "88cefcee7eddef4c2b78e1e08c5395fd",
})

const wallets = [
  createWallet("io.metamask"),
  createWallet("com.okex.wallet"),
  createWallet("com.crypto.wallet"),
  createWallet("com.trustwallet.app"),
]

export function GalleryHeader() {
  const { theme, setTheme } = useTheme()

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Title */}
          <div className="flex items-center gap-4">
            <img src="/favicon.ico" alt="MEMEXCORP" className="w-10 h-10" />
            <div>
              <h1 className="text-2xl font-bold text-foreground">MEMEXCORP</h1>
              <p className="text-sm text-muted-foreground">Digital Art Collection</p>
            </div>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex items-center gap-2 flex-1 max-w-md mx-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <input
                type="text"
                placeholder="Search NFTs..."
                className="w-full pl-10 pr-4 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring text-sm"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <Badge variant="outline" className="hidden sm:flex">
              144 NFTs
            </Badge>
            <Badge variant="outline" className="hidden sm:flex">
              Polygon
            </Badge>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="w-9 h-9 p-0"
            >
              <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="sr-only">Toggle theme</span>
            </Button>
            <ConnectButton
              auth={{
                async doLogin(params) {
                  console.log("[v0] User login:", params)
                },
                async doLogout() {
                  console.log("[v0] User logout")
                },
                async getLoginPayload(params) {
                  console.log("[v0] Get login payload:", params)
                  return { payload: "login" }
                },
                async isLoggedIn() {
                  return false
                },
              }}
              client={client}
              connectButton={{ label: "MEMEXCORP DAPP" }}
              connectModal={{ size: "wide", title: "MEMEXCORP DAPP" }}
              wallets={wallets}
            />
            <Button variant="ghost" size="sm" className="md:hidden">
              <Menu className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
