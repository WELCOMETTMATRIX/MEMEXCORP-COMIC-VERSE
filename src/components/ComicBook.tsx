import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight, BookOpen, ChevronLeft, ChevronRight, Grid2X2, X } from "lucide-react";
import { CONTRACT, chapterFor, formatPrice, narrationFor, nfts, type Nft } from "@/lib/story";
import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/use-mobile";

type Face = { key: string; render: (near: boolean) => ReactNode };

function Artwork({ nft, className = "" }: { nft: Nft; className?: string }) {
  const [failed, setFailed] = useState(false);
  return failed ? <div className="artwork-missing"><BookOpen /><span>{nft.name}</span><span>Artwork unavailable</span></div> : <img src={nft.image} alt={nft.name} className={className} draggable={false} onError={() => setFailed(true)} />;
}

function Cover() {
  const hero = nfts[0];
  return <div className="comic-page cover-page">
    <div className="cover-topline"><span>MEMEX COMICS</span><span>VOL. 01 / POLYGON</span></div>
    <div className="cover-heading"><span className="cover-kicker">THE ORIGINAL ON-CHAIN ADVENTURE</span><h2>MEMEX<br /><span>CORP</span></h2></div>
    <div className="cover-art">{hero && <Artwork nft={hero} />}<span className="edition-stamp">{nfts.length}<br /><small>COLLECTIBLES</small></span></div>
    <div className="cover-bottom"><span className="font-display">THE MARS<br />CHRONICLES</span><span className="cover-issue">ISSUE<br /><strong>001</strong></span></div>
    <div className="cover-strip">GOLD. DUST. MEMES. A NEW FRONTIER.</div>
  </div>;
}

function Panel({ nft, index, near }: { nft: Nft; index: number; near: boolean }) {
  const ch = chapterFor(index);
  return <div className="comic-page story-page">
    <div className="page-topline"><span>CHAPTER {String(ch.number).padStart(2, "0")}</span><span>THE MARS CHRONICLES</span></div>
    <div className="caption-box font-display">{ch.isStart ? ch.title : narrationFor(index)}</div>
    <div className="story-art">{near && <Artwork nft={nft} />}</div>
    <div className="nft-details"><div><span className="nft-number">ARTIFACT #{String(nft.id).padStart(3, "0")} · {nft.scarcity || "Collectible"}</span><h3 className="font-display">{nft.name}</h3></div><div className="price-label"><span>PRICE</span><strong>{formatPrice(nft.price)}</strong></div></div>
    <div className="page-bottom"><a href={`https://opensea.io/assets/matic/${CONTRACT}/${nft.id}`} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>VIEW NFT <ArrowUpRight size={12} /></a><span>{String(index + 1).padStart(3, "0")}</span></div>
  </div>;
}

function BackCover() {
  return <div className="comic-page back-cover"><span className="cover-kicker">MEMEX COMICS / VOL. 01</span><h2 className="font-display">THE END<span>?</span></h2><p>To be continued on-chain.</p><div className="back-divider" /><span className="font-display text-3xl">MEMEX CORP</span><p className="break-all text-xs">Polygon · {CONTRACT}</p></div>;
}

const faces: Face[] = [
  { key: "cover", render: () => <Cover /> },
  ...nfts.map((n, i) => ({ key: `n${n.id}`, render: (near: boolean) => <Panel nft={n} index={i} near={near} /> })),
];
if (faces.length % 2 === 0) faces.push({ key: "blank", render: () => <div className="comic-page back-cover"><span className="font-display text-3xl">THE STORY LIVES ON.</span></div> });
faces.push({ key: "back", render: () => <BackCover /> });
const sheets = Array.from({ length: Math.ceil(faces.length / 2) }, (_, i) => ({ front: faces[i * 2], back: faces[i * 2 + 1] })).filter((sheet): sheet is { front: Face; back: Face } => Boolean(sheet.front && sheet.back));

export function ComicBook() {
  const [position, setPosition] = useState(0);
  const [showIndex, setShowIndex] = useState(false);
  const mobile = useIsMobile();
  const touchStart = useRef<number | null>(null);
  const total = sheets.length;
  // Position is a face index; desktop spreads show the two faces around an even position.
  const flipped = Math.ceil(position / 2);
  const end = mobile ? faces.length - 1 : total * 2;
  const next = useCallback(() => setPosition((f) => Math.min(end, mobile ? f + 1 : (Math.ceil(f / 2) + 1) * 2)), [end, mobile]);
  const prev = useCallback(() => setPosition((f) => Math.max(0, mobile ? f - 1 : (Math.ceil(f / 2) - 1) * 2)), [mobile]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === "Escape") setShowIndex(false);
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);
  const current = Math.max(0, Math.min(nfts.length - 1, (mobile ? position : flipped * 2 - 1) - 1));
  const chapter = chapterFor(current);
  const cover = position === 0;
  const finished = position >= end;
  const activeFace = faces[Math.min(position, faces.length - 1)];
  return <section className="reader-section">
    <div className="reader-heading"><div><div className="reader-eyebrow"><span /> THE COLLECTIBLE COMIC · VOL. 01</div><h1 className="font-display">The Mars Chronicles<span className="text-primary">.</span></h1></div><div className="issue-note"><span className="font-display">NOT YOUR ORDINARY COMIC.</span><span>{nfts.length} artifacts. One on-chain universe.</span></div></div>
    <div className="reader-toolbar"><div className="flex items-center gap-3"><BookOpen size={15} className="text-primary" /><span>{cover ? "The beginning" : finished ? "The final transmission" : `Chapter ${String(chapter.number).padStart(2, "0")} — ${chapter.title}`}</span></div><Button variant="ghost" size="sm" onClick={() => setShowIndex((s) => !s)} aria-expanded={showIndex}><Grid2X2 /> Chapters</Button></div>
    {showIndex && <div className="chapter-index"><div className="flex items-center justify-between"><span className="font-display text-xl">CONTENTS</span><Button variant="ghost" size="icon" aria-label="Close chapters" onClick={() => setShowIndex(false)}><X /></Button></div><div className="chapter-list">{nfts.map((_, i) => ({ i, ch: chapterFor(i) })).filter(({ ch }) => ch.isStart).map(({ i, ch }) => <Button key={i} variant="ghost" onClick={() => { setPosition(mobile ? i + 1 : Math.ceil((i + 2) / 2) * 2); setShowIndex(false); }}><span className="text-primary">{String(ch.number).padStart(2, "0")}</span><span>{ch.title}</span><ChevronRight /></Button>)}</div></div>}
    <div className="reading-desk" onTouchStart={(e) => { touchStart.current = e.touches[0]?.clientX ?? null; }} onTouchEnd={(e) => { const x = e.changedTouches[0]?.clientX; if (touchStart.current !== null && x !== undefined && Math.abs(x - touchStart.current) > 45) { if (x < touchStart.current) next(); else prev(); } touchStart.current = null; }}>
      <span className="desk-label">MEMEX CORP ARCHIVE / 001</span>
      {mobile ? <div className="mobile-page">{activeFace?.render(true)}</div> : <div className="book-stage"><div className={`book ${cover ? "book-closed" : finished ? "book-finished" : "book-open"}`}>{sheets.map((s, i) => {
        const isFlipped = i < flipped;
        const near = Math.abs(i - flipped) <= 2;
        return <div key={s.front.key} className={`sheet ${i === flipped || i === flipped - 1 ? "active-sheet" : ""}`} style={{ transform: `rotateY(${isFlipped ? -180 : 0}deg)`, zIndex: isFlipped ? i : total - i }} onClick={() => isFlipped ? prev() : next()}><div className="face front">{s.front.render(near)}</div><div className="face back">{s.back.render(near)}</div></div>;
      })}</div></div>}
      <span className="desk-edition">POLYGON · FIRST EDITION</span>
    </div>
    <div className="reader-controls"><Button variant="outline" size="icon" onClick={prev} disabled={position === 0} aria-label="Previous page" title="Previous page" className="reader-arrow"><ChevronLeft /></Button><div className="reader-progress"><div className="progress-caption"><span>{cover ? "FRONT COVER" : finished ? "BACK COVER" : `PAGE ${mobile ? position : Math.max(1, flipped * 2 - 1)} / ${nfts.length}`}</span><span>{String(Math.min(100, Math.round(position / end * 100))).padStart(2, "0")}%</span></div><input type="range" min={0} max={end} step={mobile ? 1 : 2} value={Math.min(position, end)} onChange={(e) => setPosition(Number(e.target.value))} aria-label="Jump to page" /></div><Button variant="outline" size="icon" onClick={next} disabled={finished} aria-label="Next page" title="Next page" className="reader-arrow"><ChevronRight /></Button></div>
    <div className="reader-footnote"><span><span className="status-dot" /> PRESERVED ON POLYGON</span><span>VOL. 01 — {nfts.length} COLLECTIBLES</span></div>
  </section>;
}
