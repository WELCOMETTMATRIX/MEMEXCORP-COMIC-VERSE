// Shared wrapper for the merged MEMEXCORP apps: app-specific providers plus a universe switcher.
import type { ReactNode } from "react";
import { ThirdwebProvider } from "thirdweb/react";
import { UniverseNav } from "@/components/UniverseNav";

export function AppFrame({ kind, children }: { kind: "site" | "dapp" | "store"; children: ReactNode }) {
  const body = <div className={`memex-app memex-app--${kind} dark`}>{children}<UniverseNav /></div>;
  return kind === "dapp" ? <ThirdwebProvider>{body}</ThirdwebProvider> : body;
}
