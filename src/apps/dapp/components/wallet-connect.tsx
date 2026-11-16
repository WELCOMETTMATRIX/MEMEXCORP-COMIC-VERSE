// @ts-nocheck

import { ConnectButton } from "thirdweb/react"
import { createThirdwebClient } from "thirdweb"
import { createWallet } from "thirdweb/wallets"

const client = createThirdwebClient({
  clientId: "88cefcee7eddef4c2b78e1e08c5395fd",
})

const wallets = [
  createWallet("io.metamask"),
  createWallet("com.coinbase.wallet"),
  createWallet("walletConnect"),
  createWallet("com.trustwallet.app"),
]

export function WalletConnect() {
  return (
    <ConnectButton
      client={client}
      wallets={wallets}
      connectButton={{
        label: "CONNECT WALLET",
        className:
          "font-mono bg-emerald-600 hover:bg-emerald-700 text-black font-bold px-6 py-3 rounded-lg border-2 border-emerald-400 shadow-lg hover:shadow-emerald-400/50 transition-all duration-300",
      }}
      connectModal={{
        size: "wide",
        title: "MEMEXCORP PROTOCOL ACCESS",
        titleIcon: "🛡️",
      }}
      theme="dark"
    />
  )
}
