import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Reveal } from "@/components/site/primitives";
import { BookMockup, CoverArt, Portrait } from "@/components/showcase/art";
import { AgencyCta, BuyRow, DemoBar, sampleHead } from "@/components/showcase/shell";
import { NewsletterDemo } from "@/components/showcase/NewsletterDemo";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/author-website-showcase_/starter")({
  head: sampleHead("starter", "Independent Author Starter Website concept", "A working demo of a polished starter website for a first-time or self-published author: featured book, about, newsletter and contact. Fictional content by Literary Marketing."),
  component: StarterDemo,
});

const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0c3a37]";
const NAV = [["The book", "s10-book"], ["About", "s10-about"], ["Newsletter", "s10-news"], ["Contact", "s10-contact"]] as const;
const PAL: [string, string, string, string] = ["#0c3a37", "#17837a", "#bff5ea", "#effffb"];

function StarterDemo() {
  const [f, setF] = useState({ name: "", email: "", msg: "" });
  const [err, setErr] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const x: Record<string, string> = {};
    if (!f.name.trim()) x.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) x.email = "Please enter a valid email address.";
    if (f.msg.trim().length < 10) x.msg = "Please write a short message (10 characters or more).";
    setErr(x);
    if (!Object.keys(x).length) { setSent(true); trackEvent("showcase_sample_form", { sample: "starter" }); }
  };
  const input = "mt-1 w-full min-h-11 rounded-lg border border-[#0c3a37]/30 bg-white px-3";
  return (
    <div className="min-h-screen bg-[#f2fbf8] font-sans text-[#0c2f2c]">
      <a href="#s10-main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:bg-white focus:px-4 focus:py-2">Skip to content</a>
      <DemoBar n="10" className="bg-[#0c3a37] text-white" btnClass="rounded bg-[#bff5ea] text-[#0c3a37]" />
      <header className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-5 py-5">
        <a href="#s10-main" className={cn("text-2xl font-bold", FOCUS)}>Kit Fenwick</a>
        <nav aria-label="Sample site" className="flex flex-wrap gap-x-5">{NAV.map(([l, id]) => <a key={id} href={`#${id}`} className={cn("flex min-h-11 items-center text-sm font-medium hover:text-[#17837a]", FOCUS)}>{l}</a>)}</nav>
      </header>

      <main id="s10-main" tabIndex={-1} className="outline-none">
        <section id="s10-book" aria-labelledby="s10-hero" className="mx-auto grid max-w-5xl scroll-mt-6 items-center gap-10 px-5 py-12 md:grid-cols-2 md:py-20">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.3em] text-[#17837a]">Debut novel</p>
            <h1 id="s10-hero" className="text-5xl font-bold leading-[1.05] sm:text-6xl">A Map of Small Hours</h1>
            <p className="mt-4 max-w-md text-lg">One sleepless night, one borrowed key, and a town that looks completely different after midnight.</p>
            <div className="mt-6"><BuyRow sample="starter" primaryClass="rounded-lg bg-[#17837a] px-5 text-sm font-semibold text-white" btnClass="rounded-lg border border-[#17837a] px-5 text-sm font-semibold text-[#17837a] hover:bg-[#bff5ea]" noteClass="text-[#0c2f2c]" retailers={["Amazon", "Kobo", "Direct from the author"]} /></div>
            <p className="text-xs">Fictional author and book created for this demonstration.</p>
          </div>
          <Reveal><div className="mx-auto w-60 sm:w-72"><BookMockup tilt={-14}><CoverArt motif="map" title="A Map of Small Hours" author="Kit Fenwick" tag="A Novel" palette={PAL} /></BookMockup></div></Reveal>
        </section>

        <section aria-label="Why readers love it" className="bg-white px-5 py-12"><ul className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
          {[["Quietly gripping", "A short, absorbing read for one long evening."], ["A town you can walk", "Every street on the map is a real place in the story."], ["Warm, funny, true", "Big feelings in small, sharp scenes."]].map(([t, d]) => <li key={t} className="rounded-xl border border-[#0c3a37]/15 p-5"><p className="text-xl font-bold">{t}</p><p className="mt-1 text-[#2f5a56]">{d}</p></li>)}
        </ul><p className="mx-auto mt-3 max-w-5xl text-xs text-[#2f5a56]">Illustrative copy written for this demo, not real reviews.</p></section>

        <section id="s10-about" aria-labelledby="s10-about-h" className="mx-auto grid max-w-5xl scroll-mt-6 items-center gap-10 px-5 py-16 md:grid-cols-[0.5fr_1fr]">
          <div className="mx-auto w-56 md:w-full"><Portrait name="Kit Fenwick" skin="#e8be9b" hair="#2a2a2a" style="curly" shirt="#17837a" glasses bg={["#bff5ea", "#7ed9c6"]} className="rounded-2xl" /><p className="mt-1 text-xs">Illustrated portrait, not a photograph.</p></div>
          <div><h2 id="s10-about-h" className="text-4xl font-bold">About Kit</h2><p className="mt-3 max-w-xl text-lg">Kit Fenwick writes in the early hours, mostly with a cat on the keyboard. A Map of Small Hours is their first novel, written over four winters and one very long train commute.</p><p className="mt-2 text-xs">Fictional biography written for this demonstration.</p></div>
        </section>

        <section id="s10-news" aria-labelledby="s10-news-h" className="scroll-mt-6 bg-[#bff5ea] px-5 py-16"><div className="mx-auto max-w-xl text-center">
          <h2 id="s10-news-h" className="text-4xl font-bold">Get the first chapter free</h2><p className="mt-2">Join the list and read chapter one today. News and new books after that, nothing more.</p>
          <NewsletterDemo className="mt-5 text-left" inputClass="rounded-lg border border-[#0c3a37]/40 bg-white px-4" buttonClass="rounded-lg bg-[#0c3a37] px-6 text-sm font-semibold text-white" />
        </div></section>

        <section id="s10-contact" aria-labelledby="s10-contact-h" className="mx-auto max-w-xl scroll-mt-6 px-5 py-16">
          <h2 id="s10-contact-h" className="text-4xl font-bold">Say hello</h2>
          <form onSubmit={submit} noValidate className="mt-4">
            {sent ? <p role="status" className="text-lg font-semibold">Thanks, {f.name}! Demo only: nothing was sent.</p> : <>
              {([["name", "Your name", "text"], ["email", "Email", "email"]] as const).map(([k, l, t]) => <div key={k} className="mb-3"><label htmlFor={`s10-${k}`} className="text-sm font-medium">{l}</label><input id={`s10-${k}`} type={t} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} aria-invalid={!!err[k]} className={input} />{err[k] && <p role="alert" className="text-sm text-red-700">{err[k]}</p>}</div>)}
              <div className="mb-3"><label htmlFor="s10-msg" className="text-sm font-medium">Message</label><textarea id="s10-msg" rows={3} value={f.msg} onChange={(e) => setF({ ...f, msg: e.target.value })} aria-invalid={!!err.msg} className={cn(input, "py-2")} />{err.msg && <p role="alert" className="text-sm text-red-700">{err.msg}</p>}</div>
              <button type="submit" className={cn("min-h-11 rounded-lg bg-[#17837a] px-6 font-semibold text-white", FOCUS)}>Send message</button>
            </>}
          </form>
        </section>
      </main>
      <AgencyCta n="10" heading="A focused, beautiful website for your first book." className="bg-[#17837a] text-white" btnClass="rounded bg-white text-[#0c3a37]" ghostClass="rounded border border-white/70 hover:bg-white/10" />
      <footer className="px-5 py-8 text-center text-xs">Demonstration concept by Literary Marketing. All authors, books and artwork are fictional. Sample handle (not real): @kitfenwick</footer>
    </div>
  );
}
