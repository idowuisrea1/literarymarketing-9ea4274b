import { CoverArt, type Motif, type Palette } from "./art";

/**
 * Cover used by Samples 01 and 02. It now renders finished vector cover artwork (see art.tsx)
 * instead of a gradient with text. The two colours it receives pick the artwork's palette.
 */
const MOTIFS: Record<string, Motif> = {
  "Ninety Days to Midnight": "harbor",
  "Cold Harbor Rising": "harbor",
  "The Salt Ledger": "map",
  "Dead Reckoning at Dusk": "glass",
  "Lowtide Protocol": "river",
  "The Quiet Passenger": "glass",
  "Glass House Rules": "glass",
  "Last Light Motel": "deco",
  "The Quiet Orchard": "orchard",
  "A Season of Salt": "river",
  "Small Weather": "moon",
};

const ALL: Motif[] = ["harbor", "orchard", "bloom", "crown", "glass", "steps", "moon", "river", "deco", "map"];

function mix(a: string, b: string, t: number) {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const [x, y] = [p(a), p(b)];
  return `#${x.map((v, i) => Math.round(v + (y[i]! - v) * t).toString(16).padStart(2, "0")).join("")}`;
}

export function BookCover({ title, author, from, to, tag = "A Novel", className }: { title: string; author: string; from: string; to: string; tag?: string; className?: string }) {
  const motif = MOTIFS[title] ?? ALL[title.length % ALL.length]!;
  const palette: Palette = [mix(from, "#000000", 0.62), from, mix(to, "#ffffff", 0.35), "#ffffff"];
  return <CoverArt motif={motif} title={title} author={author} tag={tag} palette={palette} className={className} />;
}
