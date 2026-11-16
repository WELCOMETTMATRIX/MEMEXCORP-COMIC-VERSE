import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight, BookOpen, ChevronLeft, ChevronRight, Grid2X2, X } from "lucide-react";
import { CONTRACT, chapterFor, formatPrice, narrationFor, nfts, type Nft } from "@/lib/story";
import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/use-mobile";
import marsWorld from "@/assets/mars-world.jpg";

type Face = { key: string; render: (near: boolean) => ReactNode };

function Artwork({ nft, className = "" }: { nft: Nft; className?: string }) {
  const [failed, setFailed] = useState(false);
  return failed ? <div className="artwork-missing"><BookOpen /><span>{nft.name}</span><span>Artwork unavailable</span></div> : <img src={nft.image} alt={nft.name} className={className} draggable={false} onError={() => setFailed(true)} />;
}

function Cover() {
  const hero = nfts[0];
  return <div className="comic-page cover-page">
    <div className="cover-topline"><span>MEMEX COMICS GROUP</span><span>POLYGON / NO. 001</span></div>
    <div className="cover-heading"><span className="cover-kicker">A STRANGE NEW WORLD. AN IMPOSSIBLE FORTUNE.</span><h2>MEMEX <span>CORP</span></h2><div className="cover-subtitle font-display">THE MARS CHRONICLES</div></div>
    <div className="cover-art"><div className="cover-collage">{hero && <Artwork nft={hero} />}{nfts.slice(1, 3).map(nft => <div className="cover-inset" key={nft.id}><Artwork nft={nft} /></div>)}</div><span className="edition-stamp">{nfts.length}<br /><small>ARTIFACTS</small></span><span className="cover-shout font-display">MARS<br />OR BUST!</span><span className="cover-dialogue">“That signal…<br />it's not from Earth.”</span></div>
    <div className="cover-bottom"><span className="font-display">THE GOLD RUSH<br />GOES COSMIC!</span><span className="cover-issue">FIRST EDITION<br /><strong>001</strong></span></div>
    <div className="cover-strip"><span className="cover-barcode" /> AN ON-CHAIN ODYSSEY · MEMEX CORP</div>
  </div>;
}

function Panel({ nft, index, near }: { nft: Nft; index: number; near: boolean }) {
  const ch = chapterFor(index);
  return <div className="comic-page story-page">
    <div className="page-topline"><span>CHAPTER {String(ch.number).padStart(2, "0")}</span><span>THE MARS CHRONICLES</span></div>
    <div className="caption-box font-display">{ch.isStart ? ch.title : narrationFor(index)}</div>
    <div className="establishing-panel"><img src={marsWorld} alt="Illustrated Martian frontier" loading="lazy" width={1920} height={1088} /><span className="panel-caption">{index % 2 === 0 ? "MARS. SOMEWHERE BEYOND THE KNOWN BLOCKS…" : "MEANWHILE, AT THE EDGE OF THE FRONTIER…"}</span></div>
    <div className="story-art">{near && <Artwork nft={nft} />}<span className="panel-sequence">{String(index + 1).padStart(3, "0")}</span></div>
    <div className="reaction-panel"><span className="comic-sfx font-display">{["BZZZT!", "KA-CHING!", "WHOOOSH!", "KRAK!"][index % 4]}</span><span className="speech-bubble">{["The signal is real. We're not alone.", "All that gold… who left it here?", "No turning back now. Next stop: Mars.", "Keep the transmission alive!"][index % 4]}</span></div>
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
    <img className="world-backdrop" src={marsWorld} alt="A hand-inked Martian canyon beneath a star-filled sky" width={1920} height={1088} />
    <header className="comic-masthead"><div><span className="masthead-kicker">TALES FROM THE POLYGON FRONTIER</span><h1 className="font-display">MEMEX CORP<span>®</span></h1></div><div className="masthead-edition"><span className="font-display">THE MARS CHRONICLES</span><span>VOL. 01 / FIRST EDITION</span></div></header>
    <div className="reader-toolbar"><div className="flex items-center gap-3"><span className="status-dot" /><span>{cover ? "TRANSMISSION 001 · THE BEGINNING" : finished ? "THE FINAL TRANSMISSION" : `CH. ${String(chapter.number).padStart(2, "0")} / ${chapter.title}`}</span></div><div className="flex items-center gap-2"><Button variant="ghost" size="sm" asChild><a href="#roadmap" title="Mission roadmap"><ArrowUpRight /> Roadmap</a></Button><Button variant="ghost" size="sm" onClick={() => setShowIndex((s) => !s)} aria-expanded={showIndex} title="Choose a chapter"><Grid2X2 /> Contents</Button></div></div>
    {showIndex && <div className="chapter-index"><div className="flex items-center justify-between"><span className="font-display text-xl">CONTENTS</span><Button variant="ghost" size="icon" aria-label="Close chapters" onClick={() => setShowIndex(false)}><X /></Button></div><div className="chapter-list">{nfts.map((_, i) => ({ i, ch: chapterFor(i) })).filter(({ ch }) => ch.isStart).map(({ i, ch }) => <Button key={i} variant="ghost" onClick={() => { setPosition(mobile ? i + 1 : Math.ceil((i + 2) / 2) * 2); setShowIndex(false); }}><span className="text-primary">{String(ch.number).padStart(2, "0")}</span><span>{ch.title}</span><ChevronRight /></Button>)}</div></div>}
    <div className="reading-desk" onTouchStart={(e) => { touchStart.current = e.touches[0]?.clientX ?? null; }} onTouchEnd={(e) => { const x = e.changedTouches[0]?.clientX; if (touchStart.current !== null && x !== undefined && Math.abs(x - touchStart.current) > 45) { if (x < touchStart.current) next(); else prev(); } touchStart.current = null; }}>
      {cover && <><span className="world-caption caption-one font-display">IT STARTED<br />WITH A SIGNAL.</span><span className="world-caption caption-two font-display">THEN EVERYTHING<br />WENT OFF-CHAIN.</span></>}
      {mobile ? <div className="mobile-page">{activeFace?.render(true)}</div> : <div className="book-stage"><div className={`book ${cover ? "book-closed" : finished ? "book-finished" : "book-open"}`}>{sheets.map((s, i) => {
        const isFlipped = i < flipped;
        const near = Math.abs(i - flipped) <= 2;
        return <div key={s.front.key} className={`sheet ${i === flipped || i === flipped - 1 ? "active-sheet" : ""}`} style={{ transform: `rotateY(${isFlipped ? -180 : 0}deg)`, zIndex: isFlipped ? i : total - i }} onClick={() => isFlipped ? prev() : next()}><div className="face front">{s.front.render(near)}</div><div className="face back">{s.back.render(near)}</div></div>;
      })}</div></div>}
      {cover && <Button className="open-comic font-display" onClick={next}>OPEN ISSUE 001 <ChevronRight /></Button>}
    </div>
    <div className="reader-controls"><Button variant="outline" size="icon" onClick={prev} disabled={position === 0} aria-label="Previous page" title="Previous page" className="reader-arrow"><ChevronLeft /></Button><div className="reader-progress"><div className="progress-caption"><span>{cover ? "FRONT COVER" : finished ? "BACK COVER" : `PAGE ${mobile ? position : Math.max(1, flipped * 2 - 1)} / ${nfts.length}`}</span><span>{String(Math.min(100, Math.round(position / end * 100))).padStart(2, "0")}%</span></div><input type="range" min={0} max={end} step={mobile ? 1 : 2} value={Math.min(position, end)} onChange={(e) => setPosition(Number(e.target.value))} aria-label="Jump to page" /></div><Button variant="outline" size="icon" onClick={next} disabled={finished} aria-label="Next page" title="Next page" className="reader-arrow"><ChevronRight /></Button></div>
    <div className="reader-footnote"><span>AN ON-CHAIN ODYSSEY</span><span>MEMEX COMICS GROUP © · POLYGON</span></div>
  </section>;
}
