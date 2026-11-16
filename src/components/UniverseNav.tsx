import { useState } from "react";

const LINKS = [
  { href: "/", label: "Comic Book" },
  { href: "/site", label: "Official Site" },
  { href: "/dapp", label: "NFT Gallery dApp" },
  { href: "/shop", label: "Store" },
];

export function UniverseNav() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="universe-nav" aria-label="MEMEXCORP apps">
      {open && (
        <ul className="universe-nav__list">
          {LINKS.map((l) => (
            <li key={l.href}><a href={l.href}>{l.label}</a></li>
          ))}
        </ul>
      )}
      <button type="button" className="universe-nav__toggle" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        {open ? "Close" : "MEMEX Universe"}
      </button>
    </nav>
  );
}
