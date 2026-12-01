/**
 * Author Website Showcase data.
 * Every sample uses FICTIONAL authors, titles, reviews and outlets. Nothing here is a real client,
 * real endorsement, real sales figure or real award.
 */

import type { Motif, Palette } from "@/components/showcase/art";

export const SITE_ORIGIN = "https://www.literarymarketing.online";

/** Flip to true once the showcase has been tested and approved for search engines. */
export const INDEXABLE = false;

export const GENRES = [
  ["fiction", "Fiction"],
  ["nonfiction", "Nonfiction"],
  ["romance", "Romance"],
  ["fantasy", "Fantasy"],
  ["thriller", "Thriller"],
  ["childrens", "Children's"],
  ["memoir", "Memoir"],
  ["business", "Business"],
  ["other", "Other"],
] as const;

export const STYLES = ["cinematic", "minimalist", "editorial", "literary", "luxury", "colorful", "immersive"] as const;

export type DemoPath =
  | "/author-website-showcase/bestseller"
  | "/author-website-showcase/literary"
  | "/author-website-showcase/romance"
  | "/author-website-showcase/fantasy"
  | "/author-website-showcase/thriller"
  | "/author-website-showcase/nonfiction"
  | "/author-website-showcase/childrens"
  | "/author-website-showcase/memoir"
  | "/author-website-showcase/luxury"
  | "/author-website-showcase/starter";

export type Sample = {
  id: string;
  number: string;
  name: string;
  audience: string;
  objective: string;
  genres: string[];
  styles: string[];
  features: string[];
  status: "live" | "planned";
  /** Only set when the route really exists. */
  demoPath?: DemoPath;
  art: { motif: Motif; title: string; author: string; tag: string; palette: Palette };
};

export const SAMPLES: Sample[] = [
  {
    id: "bestseller", number: "01", name: "Bestseller Author Website", status: "live", demoPath: "/author-website-showcase/bestseller",
    audience: "Commercial fiction authors with a backlist and a new release to push.",
    objective: "Show credibility, put the latest book front and centre, and make buying obvious.",
    genres: ["fiction", "thriller"], styles: ["cinematic", "editorial"],
    features: ["Latest-release hero with buy buttons", "Series and backlist browser", "Trailer preview with poster artwork", "Reviews and media sections", "Newsletter signup"],
    art: { motif: "harbor", title: "Ninety Days to Midnight", author: "Dane Corvin", tag: "A Harbor Line Thriller", palette: ["#12090b", "#7a0f14", "#ff9a8f", "#fff4ec"] },
  },
  {
    id: "literary", number: "02", name: "Literary Fiction Author", status: "live", demoPath: "/author-website-showcase/literary",
    audience: "Literary novelists and short-story writers.",
    objective: "Signal artistic quality and credibility with restraint.",
    genres: ["fiction"], styles: ["literary", "minimalist", "editorial"],
    features: ["Left-rail editorial navigation", "A section for every book, with excerpts", "Filterable selected publications", "Reviews reader", "Events list with filters"],
    art: { motif: "orchard", title: "The Quiet Orchard", author: "Imani Lowe", tag: "A Novel", palette: ["#1f2a24", "#6b7d68", "#f2e9d0", "#f6f1e7"] },
  },
  {
    id: "romance", number: "03", name: "Romance Author", status: "live", demoPath: "/author-website-showcase/romance",
    audience: "Romance authors with series and a reader community.",
    objective: "Build an emotional connection and move readers through the series.",
    genres: ["fiction", "romance"], styles: ["colorful"],
    features: ["Featured series with trope filters", "Illustrated character cards", "Reader bonuses", "Reader love notes", "Garden Club signup"],
    art: { motif: "bloom", title: "Summer at Larkspur", author: "Nell Hartley", tag: "Book One", palette: ["#4a0f2e", "#c2417a", "#ffd6e4", "#ffffff"] },
  },
  {
    id: "fantasy", number: "04", name: "Fantasy and Sci-Fi Author", status: "live", demoPath: "/author-website-showcase/fantasy",
    audience: "Fantasy and science-fiction authors building a universe.",
    objective: "Make the fictional world tangible and keep readers exploring.",
    genres: ["fiction", "fantasy"], styles: ["immersive", "cinematic"],
    features: ["Interactive realm map", "Houses and heirs", "Series guide", "Trailer preview", "Lore codex"],
    art: { motif: "crown", title: "Crown of Ash", author: "Tavish Orme", tag: "Book One", palette: ["#0b0d2e", "#2c2f7a", "#ffd27a", "#ffffff"] },
  },
  {
    id: "thriller", number: "05", name: "Thriller and Mystery Author", status: "live", demoPath: "/author-website-showcase/thriller",
    audience: "Suspense, crime and mystery authors.",
    objective: "Create curiosity while keeping the page readable and conversion-focused.",
    genres: ["fiction", "thriller"], styles: ["cinematic"],
    features: ["Case-file series tabs", "Declassify teaser", "Witness statements", "Trailer preview", "Press appearances"],
    art: { motif: "glass", title: "The Glass Alibi", author: "R. J. Castellan", tag: "A Mara Voss Thriller", palette: ["#0b0f13", "#26323c", "#b9c8d4", "#f2f6f9"] },
  },
  {
    id: "nonfiction", number: "06", name: "Nonfiction and Thought Leader", status: "live", demoPath: "/author-website-showcase/nonfiction",
    audience: "Experts, consultants and speakers with a book.",
    objective: "Turn expertise into credibility, audience growth and bookings.",
    genres: ["nonfiction", "business"], styles: ["editorial", "minimalist"],
    features: ["Positioning statement", "Expandable key ideas", "Speaking enquiry form", "Resources and articles", "Newsletter signup"],
    art: { motif: "steps", title: "The Slow Advantage", author: "Dr. Amara Quinn", tag: "Nonfiction", palette: ["#08263f", "#1f6fa8", "#8fd0ff", "#ffffff"] },
  },
  {
    id: "childrens", number: "07", name: "Children's Book Author", status: "live", demoPath: "/author-website-showcase/childrens",
    audience: "Picture-book and middle-grade authors.",
    objective: "Delight children and give parents and teachers what they need.",
    genres: ["childrens"], styles: ["colorful"],
    features: ["Age-group book filter", "Read-along page turner", "Parents and teachers corner", "School visit request", "Moon Club signup"],
    art: { motif: "moon", title: "Pip and the Paper Moon", author: "Rosa Bellweather", tag: "A Picture Book", palette: ["#1f3a8a", "#4f7cff", "#ffd84d", "#ffffff"] },
  },
  {
    id: "memoir", number: "08", name: "Memoir and Personal Story", status: "live", demoPath: "/author-website-showcase/memoir",
    audience: "Memoirists and personal-story authors.",
    objective: "Build trust so readers connect with the author's experience.",
    genres: ["memoir", "nonfiction"], styles: ["editorial"],
    features: ["Interactive life timeline", "Excerpt reader", "Interview preview", "Talks and media", "Letters signup"],
    art: { motif: "river", title: "What the River Kept", author: "Walter Adeyemi", tag: "A Memoir", palette: ["#3b2616", "#9b6a3f", "#f1d8ad", "#fff6e6"] },
  },
  {
    id: "luxury", number: "09", name: "Luxury Author Brand", status: "live", demoPath: "/author-website-showcase/luxury",
    audience: "Prominent authors and thought leaders with a premium brand.",
    objective: "Communicate premium positioning and authority without clutter.",
    genres: ["nonfiction", "other"], styles: ["luxury", "minimalist"],
    features: ["Art deco artwork", "Refined typography", "Appearances list", "Private enquiry form", "The Gilded Letter signup"],
    art: { motif: "deco", title: "Gilded Hours", author: "Vivienne Aldous", tag: "Essays on Time", palette: ["#0e0e0e", "#1c1a14", "#d4af6a", "#f5e9cf"] },
  },
  {
    id: "starter", number: "10", name: "Independent Author Starter", status: "live", demoPath: "/author-website-showcase/starter",
    audience: "First-time and self-published authors.",
    objective: "Prove a focused site works without a huge amount of content.",
    genres: ["fiction", "other"], styles: ["minimalist"],
    features: ["Featured book with buy links", "About the author", "Free first chapter signup", "Contact form", "One focused page"],
    art: { motif: "map", title: "A Map of Small Hours", author: "Kit Fenwick", tag: "A Novel", palette: ["#0c3a37", "#17837a", "#bff5ea", "#effffb"] },
  },
];

/**
 * Reference research. Observations are taken from Scott Lorenz's article (book-publicist.com).
 * The individual sites were not separately audited. These are principles only; no code, layout,
 * artwork or copy is reused. Concepts are independent and not affiliated with any reference author.
 */
export const REFERENCE_SOURCE = "https://book-publicist.com/top-30-author-websites-in-2026-compiled-by-book-publicist-scott-lorenz/";

export const REFERENCES = [
  { name: "Patrick Asare", url: "https://patrickasareauthor.com/", sample: "01", observed: "Cover high on the page, buy buttons, a trailer and media interviews together.", used: "Hero shows cover, buy buttons and trailer without any extra clicks." },
  { name: "Karen Kingsbury", url: "https://www.karenkingsbury.com/", sample: "01", observed: "One new release drives the whole page toward purchase.", used: "Latest release is the single dominant call to action." },
  { name: "Janet Evanovich", url: "https://evanovich.com/", sample: "01", observed: "A dark background makes the featured book stand out; subscribe sits in the header.", used: "Dark canvas for the cover; newsletter reachable from the navigation." },
  { name: "Colleen Coble", url: "https://colleencoble.com/", sample: "01", observed: "Clean layout with newsletter signup and dedicated areas for books and media.", used: "Separate backlist, media and newsletter sections with clear headings." },
  { name: "James Patterson", url: "https://www.jamespatterson.com/", sample: "01", observed: "Mailing list, shareable books and latest trailers.", used: "Trailer preview and newsletter are first-class sections." },
  { name: "Nora Roberts", url: "https://noraroberts.com/", sample: "01", observed: "Robust books section with a release schedule and a full book list.", used: "Browsable backlist grouped by series." },
  { name: "Nicole Krauss", url: "https://www.nicolekrauss.com/", sample: "02", observed: "Navigation sits on the left instead of the top, with a page for each book.", used: "A calm left-hand navigation rail and a dedicated section for every book." },
  { name: "Julie Orringer", url: "https://julieorringer.com/", sample: "02", observed: "Each book has its own page with a description, reviews and purchase links.", used: "Every book gets its own block with blurb, excerpt and where-to-buy links." },
  { name: "Jodi Picoult", url: "https://www.jodipicoult.com/", sample: "02", observed: "A simple white background lets the photo and book pages stand out.", used: "Plain ivory page, restrained palette and generous whitespace." },
] as const;
