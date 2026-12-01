import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Reveal } from "@/components/site/primitives";
import { BookMockup, CoverArt, Portrait } from "@/components/showcase/art";
import { AgencyCta, BuyRow, DemoBar, TrailerPanel, sampleHead } from "@/components/showcase/shell";
import { NewsletterDemo } from "@/components/showcase/NewsletterDemo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/author-website-showcase_/memoir")({
  head: sampleHead("memoir", "Memoir and Personal Story Website concept", "A working demo of a warm, personal memoir author website with a life timeline, excerpts and speaking. Fictional content by Literary Marketing."),
  component: MemoirDemo,
});

const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8a4b1f]";
const NAV = [["The story", "s8-story"], ["The memoir", "s8-book"], ["Excerpts", "s8-ex"], ["Speaking", "s8-talk"], ["Letters", "s8-letters"]] as const;
const PAL: [string, string, string, string] = ["#3b2616", "#9b6a3f", "#f1d8ad", "#fff6e6"];

const TIMELINE = [
  { y: "1968", t: "A house by the river", motif: "river" as const, d: "Born in a small river town where the water decided what time supper was." },
  { y: "1986", t: "Leaving", motif: "orchard" as const, d: "Packed one suitcase and a borrowed coat, and left on the morning train without saying goodbye." },
  { y: "1999", t: "The long way round", motif: "harbor" as const, d: "Thirteen years, six cities and a lot of lessons about what home is not." },
  { y: "2018", t: "Coming back", motif: "river" as const, d: "Returned to the river and found it had kept everything, exactly as it was." },
];
const EXCERPTS = [
  { id: "pro", label: "Prologue", text: "My father taught me to read the river the way other fathers taught their sons to read a newspaper. It told you who was coming, who was leaving, and who had not yet decided." },
  { id: "c3", label: "Chapter 3", text: "The first winter away I kept a jar of river water on the windowsill. By spring it had gone cloudy, and I understood that you cannot carry a place. You can only carry the way it taught you to look." },
];
const MEDIA = [["The Riverside Review", "Author conversation"], ["Open Door Radio", "Live interview"], ["Longform Hour", "Podcast guest"]];
const TALKS = ["Keynote: What the River Kept", "Reading and conversation", "Workshop: Writing your own story"];

function MemoirDemo() {
  const [i, setI] = useState(0);
  const [ex, setEx] = useState(EXCERPTS[0]!);
  const t = TIMELINE[i]!;
  return (
    <div className="min-h-screen bg-[#f7efe0] font-sans text-[#3b2616]">
      <a href="#s8-main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:bg-white focus:px-4 focus:py-2">Skip to content</a>
      <DemoBar n="08" className="bg-[#3b2616] text-[#f7efe0]" btnClass="bg-[#f1d8ad] text-[#3b2616]" />
      <header className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-5">
        <a href="#s8-main" className={cn("font-serif text-3xl font-semibold", FOCUS)}>Walter Adeyemi</a>
        <nav aria-label="Sample site" className="flex flex-wrap gap-x-5">{NAV.map(([l, id]) => <a key={id} href={`#${id}`} className={cn("flex min-h-11 items-center text-sm font-medium text-[#6b4a2f] hover:text-[#3b2616]", FOCUS)}>{l}</a>)}</nav>
      </header>

      <main id="s8-main" tabIndex={-1} className="outline-none">
        <section aria-labelledby="s8-hero" className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 md:grid-cols-[1.1fr_0.8fr] md:py-20">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#8a4b1f]">A memoir</p>
            <h1 id="s8-hero" className="font-serif text-5xl font-semibold italic leading-[1.05] sm:text-7xl">Some places keep you long after you leave them.</h1>
            <p className="mt-5 max-w-xl text-lg text-[#5a3d27]">What the River Kept is the story of a boy who left, a man who returned, and the water that remembered both.</p>
            <div className="mt-6"><BuyRow sample="memoir" primaryClass="bg-[#8a4b1f] px-5 text-sm font-semibold text-white" btnClass="border border-[#8a4b1f] px-5 text-sm font-semibold text-[#8a4b1f] hover:bg-[#f1d8ad]" noteClass="text-[#5a3d27]" /></div>
            <p className="text-xs text-[#6b4a2f]">Fictional author and memoir created for this demonstration.</p>
          </div>
          <Reveal><div className="mx-auto -rotate-2 bg-white p-3 pb-10 shadow-[0_20px_40px_-18px_rgba(59,38,22,.6)] sm:max-w-sm"><Portrait name="Walter Adeyemi" skin="#7a4a2e" hair="#d8d8d8" style="short" shirt="#6b4a2f" glasses beard bg={["#f1d8ad", "#d9b27a"]} /><p className="mt-3 text-center font-serif text-xl italic">Walter, then and now</p></div></Reveal>
        </section>

        <section id="s8-story" aria-labelledby="s8-story-h" className="scroll-mt-6 bg-[#efe2c8] px-5 py-16"><div className="mx-auto max-w-6xl">
          <h2 id="s8-story-h" className="font-serif text-4xl font-semibold sm:text-5xl">A life in four chapters</h2>
          <div role="tablist" aria-label="Timeline" className="mt-6 flex flex-wrap gap-2">{TIMELINE.map((x, k) => <button key={x.y} role="tab" type="button" aria-selected={i === k} onClick={() => setI(k)} className={cn("min-h-11 border-b-2 px-3 font-serif text-2xl", FOCUS, i === k ? "border-[#8a4b1f] text-[#3b2616]" : "border-transparent text-[#8a6a4f]")}>{x.y}</button>)}</div>
          <div role="tabpanel" className="mt-6 grid items-center gap-8 md:grid-cols-2">
            <div className="-rotate-1 bg-white p-3 pb-8 shadow-lg"><div className="overflow-hidden"><CoverArt motif={t.motif} title="" author="" tag="" palette={PAL} className="aspect-video w-full" label={`Illustration: ${t.t}`} /></div><p className="mt-2 text-center font-serif text-lg italic">{t.t}, {t.y}</p></div>
            <div aria-live="polite"><p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#8a4b1f]">{t.y}</p><h3 className="font-serif text-4xl font-semibold">{t.t}</h3><p className="mt-3 max-w-md text-lg text-[#5a3d27]">{t.d}</p><p className="mt-2 text-xs text-[#6b4a2f]">Illustrations are artwork created for this demo, not photographs.</p></div>
          </div>
        </div></section>

        <section id="s8-book" aria-labelledby="s8-book-h" className="mx-auto grid max-w-6xl scroll-mt-6 items-center gap-10 px-5 py-16 md:grid-cols-[0.6fr_1fr]">
          <div className="mx-auto w-56 sm:w-64"><BookMockup tilt={-16}><CoverArt motif="river" title="What the River Kept" author="Walter Adeyemi" tag="A Memoir" palette={PAL} /></BookMockup></div>
          <div><h2 id="s8-book-h" className="font-serif text-4xl font-semibold sm:text-5xl">What the River Kept</h2><p className="mt-3 max-w-xl text-lg text-[#5a3d27]">A tender, unhurried memoir about leaving, returning and the people who wait for us at the water's edge. Perfect for book clubs, with a reading guide on a live site.</p>
            <div className="mt-5 max-w-lg"><TrailerPanel sample="memoir" title="What the River Kept" btnClass="bg-[#8a4b1f] text-white" className="border border-[#3b2616]/20" poster={<CoverArt motif="river" title="What the River Kept" author="Walter Adeyemi" tag="Author interview" palette={PAL} className="aspect-video w-full" label="Video preview poster artwork" />} /></div></div>
        </section>

        <section id="s8-ex" aria-labelledby="s8-ex-h" className="scroll-mt-6 bg-[#3b2616] px-5 py-16 text-[#f7efe0]"><div className="mx-auto max-w-3xl">
          <h2 id="s8-ex-h" className="font-serif text-4xl font-semibold sm:text-5xl">From the pages</h2>
          <div role="tablist" aria-label="Excerpts" className="mt-5 flex gap-2">{EXCERPTS.map((e) => <button key={e.id} role="tab" type="button" aria-selected={ex.id === e.id} onClick={() => setEx(e)} className={cn("min-h-11 border px-4 text-sm", "focus-visible:outline focus-visible:outline-2 focus-visible:outline-white", ex.id === e.id ? "border-[#f1d8ad] bg-[#f1d8ad] text-[#3b2616]" : "border-white/40")}>{e.label}</button>)}</div>
          <p aria-live="polite" className="mt-6 font-serif text-2xl italic leading-relaxed">{ex.text}</p><p className="mt-3 text-xs text-[#d9b27a]">Original sample text written for this demo.</p>
        </div></section>

        <section id="s8-talk" aria-labelledby="s8-talk-h" className="mx-auto grid max-w-6xl scroll-mt-6 gap-10 px-5 py-16 md:grid-cols-2">
          <div><h2 id="s8-talk-h" className="font-serif text-4xl font-semibold sm:text-5xl">Talks and readings</h2><ul className="mt-5 space-y-3">{TALKS.map((x) => <li key={x} className="border-l-4 border-[#8a4b1f] bg-white p-4 font-serif text-xl">{x}</li>)}</ul></div>
          <div><h2 className="font-serif text-4xl font-semibold sm:text-5xl">In the media</h2><p className="mt-1 text-sm text-[#8a4b1f]">Fictional outlets for demonstration.</p><ul className="mt-5 divide-y divide-[#3b2616]/15 border-y border-[#3b2616]/15">{MEDIA.map(([o, k]) => <li key={o} className="flex items-baseline justify-between gap-3 py-4"><span className="font-serif text-2xl">{o}</span><span className="text-xs uppercase tracking-widest text-[#6b4a2f]">{k}</span></li>)}</ul></div>
        </section>

        <section id="s8-letters" aria-labelledby="s8-letters-h" className="mx-auto max-w-2xl scroll-mt-6 px-5 pb-20 text-center">
          <h2 id="s8-letters-h" className="font-serif text-4xl font-semibold sm:text-5xl">Letters from the river</h2>
          <p className="mt-3 text-[#5a3d27]">A short note a few times a year, with new writing and event news.</p>
          <NewsletterDemo className="mt-6 text-left" inputClass="border border-[#3b2616]/40 bg-white px-4" buttonClass="bg-[#8a4b1f] px-6 text-sm font-semibold text-white" />
        </section>
      </main>
      <AgencyCta n="08" heading="Tell your story on a website that feels like you." className="bg-[#8a4b1f] text-white" btnClass="bg-[#f7efe0] text-[#3b2616]" ghostClass="border border-white/70 hover:bg-white/10" />
      <footer className="px-5 py-8 text-center text-xs text-[#6b4a2f]">Demonstration concept by Literary Marketing. All authors, books, outlets and artwork are fictional. Sample handle (not real): @walteradeyemi</footer>
    </div>
  );
}
