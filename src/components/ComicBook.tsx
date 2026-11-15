import { useCallback, useEffect, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { CONTRACT, chapterFor, formatPrice, narrationFor, nfts, type Nft } from "@/lib/story";

type Face = { key: string; render: (near: boolean) => ReactNode };

function Cover() {
  const hero = nfts[0];
  return (
    <div className="comic-page halftone flex h-full flex-col bg-primary p-5 text-primary-foreground">
      <div className="flex items-start justify-between font-display text-sm tracking-widest">
        <span>VOL. 1</span>
        <span>POLYGON EDITION</span>
      </div>
      <h1 className="comic-title mt-3 text-center font-display text-6xl leading-none md:text-7xl">MEMEX CORP</h1>
      <p className="mt-1 text-center font-display text-xl tracking-wide text-accent">THE MARS CHRONICLES</p>
      <div className="panel mt-4 flex-1 overflow-hidden bg-card">
        {hero && <img src={hero.image} alt={hero.name} className="h-full w-full object-cover" />}
      </div>
      <p className="mt-3 text-center font-display text-lg">{nfts.length} COLLECTIBLE PANELS INSIDE!</p>
    </div>
  );
}

function Panel({ nft, index, near }: { nft: Nft; index: number; near: boolean }) {
  const ch = chapterFor(index);
  return (
    <div className="comic-page flex h-full flex-col gap-3 bg-card p-4 text-card-foreground">
      <div className="caption-box font-display">
        {ch.isStart ? `CHAPTER ${ch.number}: ${(ch.title ?? "").toUpperCase()}` : narrationFor(index)}
      </div>
      <div className="panel relative flex-1 overflow-hidden bg-muted">
        {near && (
          <img
            src={nft.image}
            alt={nft.name}
            className="absolute inset-0 h-full w-full object-contain"
            draggable={false}
          />
        )}
        <div className="speech absolute left-3 top-3 max-w-[70%] font-display">{nft.name}</div>
        <div className="starburst absolute bottom-2 right-2 font-display">
          <span className="text-[10px] leading-none">PRICE</span>
          <span className="text-sm leading-tight">{formatPrice(nft.price)}</span>
        </div>
      </div>
      <div className="flex items-center justify-between font-display text-xs tracking-wider text-muted-foreground">
        <span>#{nft.id} · {nft.scarcity || "Collectible"}</span>
        <a
          className="underline decoration-2 hover:text-primary"
          href={`https://opensea.io/assets/matic/${CONTRACT}/${nft.id}`}
          target="_blank"
          rel="noreferrer"
          onClick={(e) => e.stopPropagation()}
        >
          VIEW NFT
        </a>
        <span>PG {index + 1}</span>
      </div>
    </div>
  );
}

function BackCover() {
  return (
    <div className="comic-page halftone flex h-full flex-col items-center justify-center gap-4 bg-primary p-6 text-center text-primary-foreground">
      <p className="comic-title font-display text-6xl">THE END?</p>
      <p className="font-display text-lg">To be continued on-chain…</p>
      <p className="break-all text-xs opacity-80">Polygon · {CONTRACT}</p>
    </div>
  );
}

const faces: Face[] = [
  { key: "cover", render: () => <Cover /> },
  ...nfts.map((n, i) => ({ key: `n${n.id}`, render: (near: boolean) => <Panel nft={n} index={i} near={near} /> })),
];
if (faces.length % 2 === 0) faces.push({ key: "blank", render: () => <div className="comic-page halftone h-full bg-secondary" /> });
faces.push({ key: "back", render: () => <BackCover /> });

const sheets = Array.from({ length: faces.length / 2 }, (_, i) => ({ front: faces[i * 2]!, back: faces[i * 2 + 1]! }));

export function ComicBook() {
  const [flipped, setFlipped] = useState(0); // number of sheets turned
  const total = sheets.length;
  const next = useCallback(() => setFlipped((f) => Math.min(total, f + 1)), [total]);
  const prev = useCallback(() => setFlipped((f) => Math.max(0, f - 1)), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  const shift = flipped === 0 ? "-25%" : flipped === total ? "25%" : "0%";

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="book-stage">
        <div className="book" style={{ transform: `translateX(${shift}) rotateX(12deg)` }}>
          {sheets.map((s, i) => {
            const isFlipped = i < flipped;
            const near = Math.abs(i - flipped) <= 2;
            return (
              <div
                key={s.front.key}
                className="sheet"
                style={{
                  transform: `rotateY(${isFlipped ? -180 : 0}deg)`,
                  zIndex: isFlipped ? i : total - i,
                }}
                onClick={() => (isFlipped ? prev() : next())}
              >
                <div className="face front">{s.front.render(near)}</div>
                <div className="face back">{s.back.render(near)}</div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="flex items-center gap-4 font-display">
        <button onClick={prev} disabled={flipped === 0} aria-label="Previous page" className="comic-btn">
          <ChevronLeft />
        </button>
        <input
          type="range"
          min={0}
          max={total}
          value={flipped}
          onChange={(e) => setFlipped(Number(e.target.value))}
          className="w-40 accent-primary md:w-72"
          aria-label="Jump to page"
        />
        <button onClick={next} disabled={flipped === total} aria-label="Next page" className="comic-btn">
          <ChevronRight />
        </button>
      </div>
      <p className="text-sm text-muted-foreground">Click a page or use ← → to turn</p>
    </div>
  );
}
