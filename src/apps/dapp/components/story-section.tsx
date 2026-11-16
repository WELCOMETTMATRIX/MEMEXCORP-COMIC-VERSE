// @ts-nocheck
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function StorySection() {
  const storyChapters = [
    {
      id: "0x001",
      title: "PROTOCOL_INITIALIZATION",
      subtitle: "The Genesis Block",
      description:
        "MEMEXCORP.exe discovered quantum blockchain capabilities, establishing connection to the distributed ledger of cosmic power.",
      status: "COMPLETED",
      icon: "⚡",
      color: "emerald",
      technical: "Smart contract deployed at genesis block #0",
    },
    {
      id: "0x002",
      title: "SPACE_GEMS_PROTOCOL",
      subtitle: "Artifact Discovery",
      description:
        "Critical NFT assets detected: Space Gems collection containing universe-stabilizing metadata and quantum properties.",
      status: "SECURED",
      icon: "💎",
      color: "purple",
      technical: "Contract: 0x45879A7eE8fd364a510ede80418254cC039A2F67",
    },
    {
      id: "0x003",
      title: "MALICIOUS_CONTRACTS",
      subtitle: "Threat Detection",
      description:
        "Evil Doges malware identified: corrupted smart contracts attempting to exploit Space Gems vulnerabilities.",
      status: "CONTAINED",
      icon: "🛡️",
      color: "red",
      technical: "Threat vector: 0x8D78529E297F4BF08e19Ee24Fb81C6659666AFdA",
    },
    {
      id: "0x004",
      title: "ALLIANCE_FORMATION",
      subtitle: "Protocol Merge",
      description:
        "Dripping Doges allied protocols integrated: liquid state smart contracts providing adaptive defense mechanisms.",
      status: "ACTIVE",
      icon: "🤝",
      color: "cyan",
      technical: "Allied contract: 0x7Df5F1D15cb16e6544152a09c3Fd94581B5C7c06",
    },
    {
      id: "0x005",
      title: "VICTORY_EXECUTION",
      subtitle: "Threat Neutralized",
      description:
        "Combined protocol execution successful: malicious contracts quarantined, Space Gems integrity restored.",
      status: "SUCCESS",
      icon: "✅",
      color: "green",
      technical: "Transaction hash: 0x...victory",
    },
    {
      id: "0x006",
      title: "PROTOCOL_MISSING",
      subtitle: "Critical Error",
      description:
        "MEMEXCORP protocol unexpectedly terminated. Last known state: UNKNOWN. New threat signatures detected.",
      status: "ERROR",
      icon: "❌",
      color: "yellow",
      technical: "Status: CONNECTION_TIMEOUT",
    },
  ]

  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="terminal-window p-6 mb-12 neon-glow">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
            <span className="text-muted-foreground text-sm ml-2 font-mono">memexcorp@blockchain:~/logs$</span>
          </div>
          <h2 className="text-4xl font-bold text-emerald-400 font-mono terminal-cursor">PROTOCOL_HISTORY.log</h2>
          <p className="text-muted-foreground mt-2 font-mono text-sm">
            {">"} tail -f /var/log/memexcorp/blockchain_events.log
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {storyChapters.map((chapter) => (
            <Card
              key={chapter.id}
              className="terminal-window neon-glow hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            >
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between mb-2">
                  <Badge
                    variant="outline"
                    className={`font-mono text-xs ${
                      chapter.color === "emerald"
                        ? "text-emerald-400 border-emerald-400"
                        : chapter.color === "purple"
                          ? "text-purple-400 border-purple-400"
                          : chapter.color === "red"
                            ? "text-red-400 border-red-400"
                            : chapter.color === "cyan"
                              ? "text-cyan-400 border-cyan-400"
                              : chapter.color === "green"
                                ? "text-green-400 border-green-400"
                                : "text-yellow-400 border-yellow-400"
                    }`}
                  >
                    {chapter.id}
                  </Badge>
                  <div className="text-2xl">{chapter.icon}</div>
                </div>

                <CardTitle className="text-emerald-400 font-mono text-lg">{chapter.title}</CardTitle>
                <CardDescription className="font-mono text-xs text-muted-foreground">
                  {chapter.subtitle}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-sm text-foreground leading-relaxed">{chapter.description}</p>

                <div className="bg-muted/30 p-3 rounded font-mono text-xs">
                  <div className="text-muted-foreground mb-1">TECHNICAL:</div>
                  <div className="text-foreground break-all">{chapter.technical}</div>
                </div>

                <div className="flex items-center justify-between">
                  <Badge variant={chapter.status === "ERROR" ? "destructive" : "default"} className="font-mono text-xs">
                    {chapter.status}
                  </Badge>
                  <div
                    className={`w-2 h-2 rounded-full ${
                      chapter.status === "COMPLETED" || chapter.status === "SUCCESS"
                        ? "bg-emerald-400"
                        : chapter.status === "SECURED" || chapter.status === "ACTIVE"
                          ? "bg-cyan-400"
                          : chapter.status === "CONTAINED"
                            ? "bg-yellow-400"
                            : "bg-red-400"
                    } animate-pulse`}
                  ></div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 terminal-window p-6">
          <div className="font-mono text-sm space-y-1">
            <div className="text-emerald-400">
              <span className="text-muted-foreground">$</span> grep -i "memexcorp" /var/log/blockchain/events.log | tail
              -5
            </div>
            <div className="text-muted-foreground pl-4">2024-01-15 12:34:56 [INFO] MEMEXCORP protocol active</div>
            <div className="text-muted-foreground pl-4">2024-01-20 08:22:11 [SUCCESS] Space Gems secured</div>
            <div className="text-muted-foreground pl-4">2024-01-25 15:45:33 [WARNING] Evil Doges detected</div>
            <div className="text-emerald-400 pl-4">2024-01-30 09:12:44 [SUCCESS] Threat neutralized</div>
            <div className="text-red-400 pl-4">2024-02-01 00:00:00 [ERROR] MEMEXCORP connection lost</div>
            <div className="text-yellow-400 pl-4">2024-02-15 14:30:22 [ALERT] New threat signatures detected</div>
            <div className="text-emerald-400 animate-pulse">
              <span className="text-muted-foreground">$</span> <span className="terminal-cursor">_</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
