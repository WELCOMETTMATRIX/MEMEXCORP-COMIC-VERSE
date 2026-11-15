import raw from "@/data/nfts.json";

export type Nft = {
  id: number;
  name: string;
  image: string;
  animation?: string | null;
  scarcity: string;
  price: string | null;
};

export const CONTRACT = "0xa41992Ad661E48C06931493e94f25816C3f1b4dD";
export const nfts = raw as Nft[];

const CHAPTERS = [
  "The Signal From Mars",
  "Suitcases Full of Gold",
  "Containers in the Dust",
  "Live on Mars",
  "Transmission Ended",
  "Mining the Red Planet",
  "Cash Martians",
  "History Rewritten",
  "Data Dark",
  "The Final Album",
];

const NARRATION = [
  "Somewhere between the blocks, a meme was minted…",
  "Nobody at MEMEX CORP expected what came next.",
  "The coordinates pointed to one place: MARS.",
  "Every artifact had a price. Every price had a story.",
  "The crew pressed on, deeper into the red dust.",
  "On-chain, nothing is ever truly lost.",
  "Then the screens flickered. Something was watching.",
  "It was rare. It was unique. It was theirs.",
];

export function chapterFor(index: number) {
  const per = Math.max(1, Math.ceil(nfts.length / CHAPTERS.length));
  const c = Math.floor(index / per);
  return { number: c + 1, title: CHAPTERS[Math.min(c, CHAPTERS.length - 1)], isStart: index % per === 0 };
}

export function narrationFor(index: number) {
  return NARRATION[index % NARRATION.length];
}

export function formatPrice(price: string | null) {
  return price && price.trim() ? price : "Price TBA";
}
