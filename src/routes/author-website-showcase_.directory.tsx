import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { ExternalLink, Eye, X } from "lucide-react";
import { ShowcaseHeader } from "@/components/showcase/ShowcaseHeader";
import { AUTHOR_REFS, AUTHORS_SOURCE, WRITER_CATEGORIES, WRITER_REFS, WRITERS_SOURCE, previewUrl, type Ref } from "@/data/references";
import { INDEXABLE, SITE_ORIGIN } from "@/data/showcase";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const TITLE = "125 Website Designs & Examples | Literary Marketing";
const DESC = "Explore 125 website designs and examples for authors, writers and publishers, then ask Literary Marketing to build a professional website tailored to your brand.";
const PAGE_URL = `${SITE_ORIGIN}/author-website-showcase/directory`;

export const Route = createFileRoute("/author-website-showcase_/directory")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { name: "robots", content: INDEXABLE ? "index, follow" : "noindex, nofollow" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: PAGE_URL },
    ],
    links: [{ rel: "canonical", href: PAGE_URL }],
  }),
  component: Directory,
});

const RING = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const PAGE = 24;

function hue(s: string) {
  let h = 0;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 360;
  return h;
}
function initials(name: string) {
  return name.replace(/\(.*\)/, "").split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0]!.toUpperCase()).join("");
}
function host(url: string) {
  try { return new URL(url).hostname.replace(/^www\./, ""); } catch { return url; }
}

/**
 * Card image. A branded tile (monogram, site name and domain) is always drawn first. When a real
 * capture of the site is ready it fades in on top. A capture that is still being prepared is never
 * shown: the tile simply stays, so the card never looks broken and nothing temporary is displayed.
 * The tile is a deliberate brand graphic, not a imitation of a screenshot.
 */
function Thumb({ r }: { r: Ref }) {
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(!!r.noEmbed);
  const [attempt, setAttempt] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const h = hue(r.name);
  const src = `https://s0.wp.com/mshots/v1/${encodeURIComponent(r.url)}?w=800&h=500${attempt ? `&r=${attempt}` : ""}`;
  return (
    <div className="relative aspect-[16/10] overflow-hidden bg-black/30">
      <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-105">
        <div aria-hidden="true" className="absolute inset-0 grid place-items-center" style={{ background: `linear-gradient(135deg, hsl(${h} 45% 20%), hsl(${(h + 45) % 360} 55% 38%))` }}>
          <div className="text-center">
            <p className="font-serif text-5xl text-white/95">{initials(r.name)}</p>
            <p className="mt-1 px-4 text-xs uppercase tracking-[0.2em] text-white/70">{host(r.url)}</p>
          </div>
        </div>
        {!failed && (
          <img
            key={attempt}
            src={src}
            alt={`Preview of the ${r.name} website`}
            width={800}
            height={500}
            loading="lazy"
            decoding="async"
            onLoad={(e) => {
              if (e.currentTarget.naturalWidth >= 600) setReady(true);
              else if (attempt < 3) timer.current = setTimeout(() => setAttempt((a) => a + 1), 4000);
            }}
            onError={() => setFailed(true)}
            className={cn("absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-500", ready ? "opacity-100" : "opacity-0")}
          />
        )}
      </div>
    </div>
  );
}

function RefCard({ r, onPreview }: { r: Ref; onPreview: (r: Ref) => void }) {
  return (
    <article className="glass group flex h-full flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-[0_20px_50px_-24px_rgba(0,0,0,0.8)]">
      <Thumb r={r} />
      <div className="flex flex-1 flex-col p-4">
        <p className="font-mono text-[10px] uppercase tracking-widest text-cyan">{r.category}</p>
        <h3 className="mt-1 font-serif text-xl leading-snug">{r.name}</h3>
        <p className="mt-1 break-all text-xs text-muted-foreground">{host(r.url)}</p>
        <div className="mt-auto flex flex-wrap gap-2 pt-4">
          <a href={r.url} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent("directory_visit", { id: r.id })} className={cn("btn-glow inline-flex min-h-11 items-center gap-1.5 rounded-full bg-gold-gradient px-4 text-sm font-semibold text-primary-foreground", RING)}>
            Visit website <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" /><span className="sr-only"> (opens {r.name} in a new tab)</span>
          </a>
          {!r.noEmbed && (
            <button type="button" onClick={() => onPreview(r)} className={cn("glass inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 text-sm font-semibold", RING)}>
              <Eye className="h-3.5 w-3.5" aria-hidden="true" /> Live preview<span className="sr-only"> of {r.name}</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

function Directory() {
  const [tab, setTab] = useState<"author" | "writers">("author");
  const [cat, setCat] = useState<string>("All");
  const [q, setQ] = useState("");
  const [count, setCount] = useState(PAGE);
  const [preview, setPreview] = useState<Ref | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (preview && !d.open) d.showModal();
    if (!preview && d.open) d.close();
  }, [preview]);

  const pool = tab === "author" ? AUTHOR_REFS : WRITER_REFS;
  const matches = useMemo(
    () => pool.filter((r) => (tab === "author" || cat === "All" || r.category === cat) && r.name.toLowerCase().includes(q.trim().toLowerCase())),
    [pool, tab, cat, q],
  );
  const shown = matches.slice(0, count);
  const reset = () => setCount(PAGE);

  return (
    <div className="min-h-screen">
      <ShowcaseHeader />
      <main className="mx-auto max-w-7xl px-5 pb-24 pt-10">
        <section aria-labelledby="dir-h1" className="relative overflow-hidden rounded-3xl border border-gold/30 bg-gradient-to-br from-gold/10 via-transparent to-cyan/10 p-6 sm:p-10">
          <div aria-hidden="true" className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
          <p className="relative font-mono text-xs uppercase tracking-[0.3em] text-cyan">Website design showcase</p>
          <h1 id="dir-h1" className="relative mt-3 max-w-4xl text-4xl font-semibold leading-tight sm:text-6xl">125 Website <span className="text-gold-gradient">Designs &amp; Examples</span></h1>
          <p className="relative mt-4 max-w-3xl text-lg text-muted-foreground">Explore a collection of website designs, creative concepts and website examples showcasing the possibilities of professional website design for authors, writers and publishers. Discover the layouts, features and visual experiences that can help bring your own website to life.</p>
          <p className="relative mt-4 max-w-3xl text-base">Find a design direction you love? <span className="text-gold">Literarymarketing</span> can help you create a professional website tailored to your brand, audience and goals.</p>
          <a href="/#contact" onClick={() => trackEvent("cta_click", { cta: "directory_intro_build" })} className={cn("btn-glow relative mt-6 inline-flex min-h-11 items-center rounded-full bg-gold-gradient px-7 text-sm font-semibold text-primary-foreground", RING)}>Build My Author Website</a>
        </section>

        <div role="group" aria-label="Collection" className="mt-8 flex flex-wrap gap-2">
          <button type="button" aria-pressed={tab === "author"} onClick={() => { setTab("author"); setCat("All"); reset(); }} className={cn("min-h-11 rounded-full border px-5 text-sm", RING, tab === "author" ? "border-gold bg-gold/10 text-gold" : "text-muted-foreground hover:text-foreground")}>Author websites ({AUTHOR_REFS.length})</button>
          <button type="button" aria-pressed={tab === "writers"} onClick={() => { setTab("writers"); setCat("All"); reset(); }} className={cn("min-h-11 rounded-full border px-5 text-sm", RING, tab === "writers" ? "border-gold bg-gold/10 text-gold" : "text-muted-foreground hover:text-foreground")}>Websites for writers ({WRITER_REFS.length})</button>
        </div>

        {tab === "writers" && (
          <div role="group" aria-label="Category" className="mt-4 flex flex-wrap gap-2">
            {["All", ...WRITER_CATEGORIES].map((c) => (
              <button key={c} type="button" aria-pressed={cat === c} onClick={() => { setCat(c); reset(); trackEvent("directory_filter", { category: c }); }} className={cn("min-h-11 rounded-full border px-4 text-sm", RING, cat === c ? "border-gold bg-gold/10 text-gold" : "text-muted-foreground hover:text-foreground")}>
                {c}{c !== "All" && ` (${WRITER_REFS.filter((r) => r.category === c).length})`}
              </button>
            ))}
          </div>
        )}

        <div className="mt-4">
          <label htmlFor="dir-search" className="sr-only">Search websites</label>
          <input id="dir-search" type="search" value={q} onChange={(e) => { setQ(e.target.value); reset(); }} placeholder="Search by name" className={cn("min-h-11 w-full max-w-md rounded-full border bg-card px-5 text-sm", RING)} />
        </div>
        <p className="mt-3 text-sm text-muted-foreground" aria-live="polite">Showing {shown.length} of {matches.length}.</p>

        {matches.length === 0 ? (
          <p className="mt-10 text-muted-foreground">No websites match that search.</p>
        ) : (
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {shown.map((r) => <li key={r.id}><RefCard r={r} onPreview={(x) => { setPreview(x); trackEvent("directory_preview", { id: x.id }); }} /></li>)}
          </ul>
        )}
        {count < matches.length && (
          <p className="mt-8 text-center"><button type="button" onClick={() => setCount(count + PAGE)} className={cn("btn-glow min-h-11 rounded-full bg-gold-gradient px-7 text-sm font-semibold text-primary-foreground", RING)}>Show more</button></p>
        )}

        <section aria-label="Sources" className="mt-16 text-sm text-muted-foreground">
          <p>Sources: <a className="text-gold underline" href={AUTHORS_SOURCE} target="_blank" rel="noopener noreferrer">The 25 Best Author Websites (Copyfolio)</a> and <a className="text-gold underline" href={WRITERS_SOURCE} target="_blank" rel="noopener noreferrer">The 100 Best Websites for Writers (The Write Life)</a>.</p>
          <p className="mt-4"><a href="/#contact" onClick={() => trackEvent("cta_click", { cta: "directory_build" })} className={cn("btn-glow inline-flex min-h-11 items-center rounded-full bg-gold-gradient px-6 font-semibold text-primary-foreground", RING)}>Build My Author Website</a></p>
        </section>
      </main>

      <dialog ref={dialog} aria-labelledby="dir-prev-h" onClose={() => setPreview(null)} onClick={(e) => { if (e.target === dialog.current) setPreview(null); }} className="m-auto h-[85vh] w-[min(96vw,72rem)] overflow-hidden rounded-2xl border bg-background p-0 text-foreground backdrop:bg-black/80">
        {preview && (
          <div className="flex h-full flex-col">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2">
              <h2 id="dir-prev-h" className="font-serif text-lg">{preview.name}</h2>
              <div className="flex items-center gap-2">
                <a href={preview.url} target="_blank" rel="noopener noreferrer" className={cn("inline-flex min-h-11 items-center gap-1.5 rounded-full bg-gold-gradient px-4 text-sm font-semibold text-primary-foreground", RING)}>Open in a new tab <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" /></a>
                <button type="button" autoFocus onClick={() => setPreview(null)} aria-label="Close preview" className={cn("grid h-11 w-11 place-items-center rounded-full glass", RING)}><X className="h-5 w-5" /></button>
              </div>
            </div>
            <p className="px-4 py-1 text-xs text-muted-foreground">If the preview stays blank, this site does not allow previews. Use Open in a new tab.</p>
            <iframe key={preview.id} src={previewUrl(preview.url)} title={`Live preview of ${preview.name}`} referrerPolicy="no-referrer" sandbox="allow-scripts allow-same-origin allow-forms allow-popups" className="min-h-0 w-full flex-1 bg-white" />
          </div>
        )}
      </dialog>
    </div>
  );
}
