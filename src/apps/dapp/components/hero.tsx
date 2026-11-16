// @ts-nocheck

import { createThirdwebClient } from "thirdweb"
import { ConnectButton } from "thirdweb/react"
import { createWallet } from "thirdweb/wallets"
import { polygon } from "thirdweb/chains"
import { Badge } from "@/components/ui/badge"

const client = createThirdwebClient({
  clientId: "88cefcee7eddef4c2b78e1e08c5395fd",
})

const wallets = [
  createWallet("io.metamask"),
  createWallet("com.okex.wallet"),
  createWallet("com.crypto.wallet"),
  createWallet("com.trustwallet.app"),
]

export function Hero() {
  return (
    <div className="relative min-h-screen flex items-center justify-center px-4">
      <div className="matrix-bg">
        <div className="absolute inset-0 opacity-20">
          {Array.from({ length: 30 }).map((_, i) => (
            <div
              key={i}
              className="absolute text-emerald-400 text-xs font-mono matrix-rain"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 3}s`,
              }}
            >
              {Array.from({ length: 30 }).map((_, j) => (
                <div key={j} className="mb-1">
                  {Math.random() > 0.7
                    ? String.fromCharCode(0x30a0 + Math.random() * 96)
                    : Math.random() > 0.5
                      ? "1"
                      : "0"}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 text-center max-w-5xl mx-auto">
        <div className="terminal-window p-8 mb-8 neon-glow">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
            <span className="text-muted-foreground text-sm ml-2 font-mono">blockchain@memexcorp:~/protocol$</span>
          </div>

          <div className="mb-6">
            <img src="/favicon.ico" alt="MEMEXCORP Protocol" className="w-24 h-24 mx-auto mb-4 neon-glow" />
          </div>

          <h1
            className="text-5xl md:text-7xl font-bold text-emerald-400 mb-4 font-mono glitch-text terminal-cursor"
            data-text="MEMEXCORP"
          >
            MEMEXCORP
          </h1>

          <div className="flex flex-wrap justify-center gap-2 mb-6">
            <Badge variant="outline" className="font-mono text-emerald-400 border-emerald-400">
              PROTOCOL_v2.1.0
            </Badge>
            <Badge variant="outline" className="font-mono text-cyan-400 border-cyan-400">
              BLOCKCHAIN_GUARDIAN
            </Badge>
            <Badge variant="outline" className="font-mono text-purple-400 border-purple-400">
              STATUS: MISSING
            </Badge>
          </div>
        </div>

        <div className="space-y-6 mb-8">
          <p className="text-xl md:text-2xl text-emerald-400 font-mono">{">"} LEGENDARY_BLOCKCHAIN_GUARDIAN.exe</p>

          <div className="terminal-window p-6 text-left">
            <div className="font-mono text-sm space-y-2">
              <div className="text-emerald-400">
                <span className="text-muted-foreground">$</span> cat /var/log/memexcorp/legend.txt
              </div>
              <div className="text-muted-foreground pl-4">
                A heroic Shiba protocol discovered quantum blockchain powers...
              </div>
              <div className="text-muted-foreground pl-4">
                Defeated malicious smart contracts and saved the DeFi universe...
              </div>
              <div className="text-red-400 pl-4">ERROR: Protocol missing. Last seen: UNKNOWN</div>
              <div className="text-yellow-400 pl-4">WARNING: New threat detected in the network...</div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <ConnectButton
            client={client}
            chain={polygon}
            connectButton={{
              label: "INITIALIZE_WEB3_CONNECTION",
              className:
                "bg-primary hover:bg-primary/90 text-primary-foreground font-mono py-4 px-8 rounded-lg text-lg transform hover:scale-105 transition-all duration-200 neon-glow",
            }}
            connectModal={{
              size: "wide",
              title: "MEMEXCORP PROTOCOL ACCESS",
            }}
            wallets={wallets}
          />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div className="terminal-window p-3">
              <div className="text-emerald-400 font-mono text-xs">NETWORK</div>
              <div className="text-foreground font-mono">Polygon</div>
            </div>
            <div className="terminal-window p-3">
              <div className="text-cyan-400 font-mono text-xs">PROTOCOL</div>
              <div className="text-foreground font-mono">ERC-721</div>
            </div>
            <div className="terminal-window p-3">
              <div className="text-purple-400 font-mono text-xs">STATUS</div>
              <div className="text-foreground font-mono">ACTIVE</div>
            </div>
            <div className="terminal-window p-3">
              <div className="text-yellow-400 font-mono text-xs">SECURITY</div>
              <div className="text-foreground font-mono">VERIFIED</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
