import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Reveal } from "@/components/site/primitives";
import { BookMockup, CoverArt, Portrait } from "@/components/showcase/art";
import { AgencyCta, BuyRow, DemoBar, sampleHead } from "@/components/showcase/shell";
import { NewsletterDemo } from "@/components/showcase/NewsletterDemo";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/author-website-showcase_/luxury")({
  head: sampleHead("luxury", "Luxury Author Brand Website concept", "A working demo of a refined, high-end author brand website with restrained typography and private enquiries. Fictional content by Literary Marketing."),
  component: LuxuryDemo,
});

const GOLD = "#d4af6a";
const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d4af6a]";
const NAV = [["The work", "s9-work"], ["Appearances", "s9-app"], ["Press", "s9-press"], ["Private enquiries", "s9-enq"]] as const;
const PAL: [string, string, string, string] = ["#0e0e0e", "#1c1a14", GOLD, "#f5e9cf"];
const APPEAR = [["The Gilded Forum", "Keynote conversation"], ["The Meridian Salon", "Private evening"], ["House of Letters", "Annual lecture"], ["The Aurelian Summit", "Closing address"]];
const PRESS = ["The Aurelian Review", "Maison & Letters", "The Quarterly Salon"];

function LuxuryDemo() {
  const [f, setF] = useState({ name: "", email: "", note: "" });
  const [err, setErr] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const x: Record<string, string> = {};
    if (!f.name.trim()) x.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) x.email = "Please enter a valid email address.";
    if (f.note.trim().length < 10) x.note = "Please add a short note (10 characters or more).";
    setErr(x);
    if (!Object.keys(x).length) { setSent(true); trackEvent("showcase_sample_form", { sample: "luxury" }); }
  };
  const line = "w-full min-h-12 border-0 border-b border-[#d4af6a]/60 bg-transparent px-0 text-[#f5e9cf] placeholder:text-[#a99567]";
  return (
    <div className="min-h-screen bg-[#0a0a0a] font-sans text-[#f5e9cf]">
      <a href="#s9-main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:bg-white focus:px-4 focus:py-2 focus:text-black">Skip to content</a>
      <DemoBar n="09" className="bg-[#d4af6a] text-black" btnClass="bg-black text-[#d4af6a]" />

      <main id="s9-main" tabIndex={-1} className="outline-none">
        <section aria-labelledby="s9-hero" className="relative flex min-h-[88vh] flex-col overflow-hidden">
          <CoverArt motif="deco" title="" author="" tag="" palette={PAL} className="pointer-events-none absolute inset-x-0 bottom-0 h-full w-full opacity-60" label="Decorative art deco artwork" />
          <header className="relative mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-6">
            <span className="grid h-12 w-12 place-items-center rounded-full border border-[#d4af6a] font-serif text-xl tracking-widest text-[#d4af6a]" aria-label="Vivienne Aldous monogram">VA</span>
            <nav aria-label="Sample site" className="flex flex-wrap gap-x-7">{NAV.map(([l, id]) => <a key={id} href={`#${id}`} className={cn("flex min-h-11 items-center text-xs uppercase tracking-[0.35em] text-[#cdbb90] hover:text-[#d4af6a]", FOCUS)}>{l}</a>)}</nav>
          </header>
          <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 pb-24">
            <Reveal><p className="text-xs uppercase tracking-[0.5em] text-[#d4af6a]">Vivienne Aldous</p><h1 id="s9-hero" className="mt-5 max-w-4xl font-serif text-6xl font-light leading-[0.98] sm:text-8xl">Time is the only luxury worth keeping.</h1><p className="mt-6 max-w-xl text-lg text-[#cdbb90]">Author of Gilded Hours and advisor to the world's most considered brands.</p></Reveal>
            <p className="mt-4 text-xs text-[#a99567]">Fictional author and book created for this demonstration.</p>
          </div>
        </section>

        <section id="s9-work" aria-labelledby="s9-work-h" className="mx-auto grid max-w-6xl scroll-mt-6 items-center gap-14 px-5 py-24 md:grid-cols-[0.7fr_1fr]">
          <Reveal><div className="mx-auto w-60 sm:w-72"><BookMockup tilt={-14}><CoverArt motif="deco" title="Gilded Hours" author="Vivienne Aldous" tag="Essays on Time" palette={PAL} /></BookMockup></div></Reveal>
          <div>
            <h2 id="s9-work-h" className="font-serif text-5xl font-light sm:text-6xl">Gilded Hours</h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-[#cdbb90]">Twelve essays on attention, craft and the quiet discipline of doing fewer things beautifully. Bound in cloth, printed in gold, made to be kept.</p>
            <div className="mt-6"><BuyRow sample="luxury" primaryClass="border border-[#d4af6a] bg-[#d4af6a] px-6 text-xs uppercase tracking-[0.3em] text-black" btnClass="border border-[#d4af6a]/60 px-6 text-xs uppercase tracking-[0.3em] text-[#d4af6a] hover:bg-white/5" noteClass="text-[#a99567]" retailers={["The signed edition", "Bookshop.org", "Amazon"]} /></div>
          </div>
        </section>

        <section id="s9-app" aria-labelledby="s9-app-h" className="mx-auto grid max-w-6xl scroll-mt-6 gap-14 border-t border-[#d4af6a]/30 px-5 py-24 md:grid-cols-[1fr_0.6fr]">
          <div>
            <h2 id="s9-app-h" className="font-serif text-5xl font-light sm:text-6xl">Appearances</h2><p className="mt-1 text-xs text-[#a99567]">Fictional events for demonstration.</p>
            <ul className="mt-8 divide-y divide-[#d4af6a]/25 border-y border-[#d4af6a]/25">{APPEAR.map(([t, k]) => <li key={t} className="flex items-baseline justify-between gap-4 py-5"><span className="font-serif text-2xl">{t}</span><span className="text-xs uppercase tracking-[0.3em] text-[#a99567]">{k}</span></li>)}</ul>
          </div>
          <div><Portrait name="Vivienne Aldous" skin="#d9a98b" hair="#3a2a1a" style="long" shirt="#111111" bg={["#2a2418", "#0e0e0e"]} className="border border-[#d4af6a]/40" /><p className="mt-2 text-xs text-[#a99567]">Illustrated portrait, not a photograph.</p></div>
        </section>

        <section id="s9-press" aria-labelledby="s9-press-h" className="scroll-mt-6 border-t border-[#d4af6a]/30 px-5 py-20 text-center">
          <h2 id="s9-press-h" className="text-xs uppercase tracking-[0.5em] text-[#d4af6a]">As featured in</h2><p className="mt-1 text-xs text-[#a99567]">Fictional publications for demonstration.</p>
          <ul className="mt-8 flex flex-wrap justify-center gap-x-14 gap-y-4 font-serif text-3xl italic text-[#cdbb90]">{PRESS.map((p) => <li key={p}>{p}</li>)}</ul>
        </section>

        <section id="s9-enq" aria-labelledby="s9-enq-h" className="mx-auto max-w-xl scroll-mt-6 border-t border-[#d4af6a]/30 px-5 py-24">
          <h2 id="s9-enq-h" className="font-serif text-5xl font-light sm:text-6xl">Private enquiries</h2>
          <p className="mt-3 text-[#cdbb90]">For keynotes, advisory work and press. All enquiries are read personally.</p>
          <form onSubmit={submit} noValidate className="mt-8">
            {sent ? <p role="status" className="font-serif text-2xl">Thank you. Demo only: nothing was sent.</p> : <>
              {([["name", "Your name", "text"], ["email", "Email address", "email"]] as const).map(([k, l, t]) => <div key={k} className="mb-4"><label htmlFor={`s9-${k}`} className="text-xs uppercase tracking-[0.3em] text-[#a99567]">{l}</label><input id={`s9-${k}`} type={t} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} aria-invalid={!!err[k]} className={line} />{err[k] && <p role="alert" className="text-sm text-red-400">{err[k]}</p>}</div>)}
              <div className="mb-4"><label htmlFor="s9-note" className="text-xs uppercase tracking-[0.3em] text-[#a99567]">Your note</label><textarea id="s9-note" rows={3} value={f.note} onChange={(e) => setF({ ...f, note: e.target.value })} aria-invalid={!!err.note} className={cn(line, "py-2")} />{err.note && <p role="alert" className="text-sm text-red-400">{err.note}</p>}</div>
              <button type="submit" className={cn("min-h-12 border border-[#d4af6a] px-8 text-xs uppercase tracking-[0.35em] text-[#d4af6a] hover:bg-[#d4af6a] hover:text-black", FOCUS)}>Send</button>
            </>}
          </form>
          <div className="mt-14"><p className="font-serif text-3xl">The Gilded Letter</p><p className="mt-1 text-[#cdbb90]">Four letters a year. Considered, never crowded.</p><NewsletterDemo className="mt-4" inputClass={line} buttonClass="border border-[#d4af6a] px-6 text-xs uppercase tracking-[0.3em] text-[#d4af6a] hover:bg-[#d4af6a] hover:text-black" /></div>
        </section>
      </main>
      <AgencyCta n="09" heading="A website as considered as your work." className="bg-[#d4af6a] text-black" btnClass="bg-black text-[#d4af6a]" ghostClass="border border-black/60 hover:bg-black/5" />
      <footer className="px-5 py-8 text-center text-xs text-[#a99567]">Demonstration concept by Literary Marketing. All authors, books, events, publications and artwork are fictional. Sample handle (not real): @vivienne.aldous</footer>
    </div>
  );
}
