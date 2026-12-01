import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Reveal } from "@/components/site/primitives";
import { BookMockup, CoverArt, Portrait, type Motif, type Palette } from "@/components/showcase/art";
import { AgencyCta, BuyRow, DemoBar, sampleHead } from "@/components/showcase/shell";
import { NewsletterDemo } from "@/components/showcase/NewsletterDemo";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/author-website-showcase_/childrens")({
  head: sampleHead("childrens", "Children's Book Author Website concept", "A working demo of a playful, colourful children's author website with age groups, a read-along and a school visit request. Fictional content by Literary Marketing."),
  component: ChildrensDemo,
});

const FOCUS = "focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#1f3a8a]";
const BIG = cn("inline-flex min-h-12 items-center justify-center rounded-full px-7 text-base font-extrabold transition-transform hover:scale-105", FOCUS);
const NAV = [["Books", "s7-books"], ["Read along", "s7-read"], ["Grown-ups", "s7-adults"], ["Say hello", "s7-hello"]] as const;
const MOON: Palette = ["#1f3a8a", "#4f7cff", "#ffd84d", "#ffffff"];

type Book = { id: string; title: string; ages: string; motif: Motif; pal: Palette; text: string };
const BOOKS: Book[] = [
  { id: "b1", title: "Pip and the Paper Moon", ages: "3-5", motif: "moon", pal: MOON, text: "Pip the fox folds a moon out of paper and takes it for a walk." },
  { id: "b2", title: "Pip and the Paper Boat", ages: "3-5", motif: "river", pal: ["#0e7490", "#22b8cf", "#fff3b0", "#ffffff"], text: "A tiny boat, a very big puddle, and a brave little crew." },
  { id: "b3", title: "Pip's Big Night", ages: "6-8", motif: "harbor", pal: ["#4a1d6b", "#a64ac9", "#ffe066", "#ffffff"], text: "The night Pip stays up past bedtime and discovers who else is awake." },
  { id: "b4", title: "The Moon Mapmakers", ages: "9-12", motif: "map", pal: ["#0b3d2e", "#2f9e6b", "#d3f9d8", "#ffffff"], text: "Three friends set out to draw the first map of the moon, using only imagination." },
];
const AGES = ["All ages", "3-5", "6-8", "9-12"];

function Fox({ x = 0, y = 0, s = 1 }: { x?: number; y?: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-60 20C-100 10-110 60-80 70C-60 76-50 50-60 20Z" fill="#ff8a3d" /><path d="M-86 62C-96 66-92 74-80 70Z" fill="#fff" />
      <ellipse cx="0" cy="30" rx="52" ry="40" fill="#ff8a3d" /><ellipse cx="0" cy="44" rx="28" ry="26" fill="#fff3e0" />
      <path d="M-34 -22L-30 -62L-8 -34Z M34 -22L30 -62L8 -34Z" fill="#ff8a3d" /><circle cx="0" cy="-6" r="40" fill="#ff8a3d" />
      <path d="M-34 6C-20 36 20 36 34 6C20 -2 -20 -2 -34 6Z" fill="#fff3e0" /><circle cx="-14" cy="-8" r="5" fill="#1b1b1b" /><circle cx="14" cy="-8" r="5" fill="#1b1b1b" /><circle cx="0" cy="8" r="5" fill="#1b1b1b" />
    </g>
  );
}

const PAGES = [
  { text: "One night, Pip found a very big, very round piece of paper.", art: (
    <><rect width="400" height="260" fill="#1f3a8a" />{[[50, 40], [330, 60], [200, 30]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3" fill="#fff" />)}<circle cx="290" cy="90" r="46" fill="#fff3b0" /><path d="M0 220C100 190 220 240 400 200V260H0Z" fill="#2f9e6b" /><Fox x={120} y={160} s={0.9} /></>) },
  { text: "He folded it once, twice, three times, until it looked just like the moon.", art: (
    <><rect width="400" height="260" fill="#4f7cff" /><circle cx="200" cy="120" r="80" fill="#ffd84d" />{[[170, 100, 14], [225, 140, 20], [195, 160, 9]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#f5c400" />)}<path d="M0 230C120 200 260 250 400 215V260H0Z" fill="#2f9e6b" /><Fox x={320} y={175} s={0.7} /></>) },
  { text: "Then Pip hung his paper moon in the window, and the real moon waved hello.", art: (
    <><rect width="400" height="260" fill="#1f3a8a" /><circle cx="310" cy="70" r="54" fill="#fff3b0" /><rect x="60" y="60" width="140" height="140" rx="10" fill="#ffb86b" /><rect x="74" y="74" width="112" height="112" fill="#0f2a6a" /><circle cx="130" cy="130" r="32" fill="#ffd84d" /><Fox x={300} y={190} s={0.8} /></>) },
];

function ChildrensDemo() {
  const [age, setAge] = useState("All ages");
  const [pg, setPg] = useState(0);
  const [form, setForm] = useState({ school: "", email: "", date: "" });
  const [err, setErr] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const books = BOOKS.filter((b) => age === "All ages" || b.ages === age);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const x: Record<string, string> = {};
    if (!form.school.trim()) x.school = "Please enter the school or library name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) x.email = "Please enter a valid email address.";
    setErr(x);
    if (!Object.keys(x).length) { setSent(true); trackEvent("showcase_sample_form", { sample: "childrens" }); }
  };
  const input = "mt-1 w-full min-h-12 rounded-2xl border-2 border-[#1f3a8a]/30 bg-white px-4";
  return (
    <div className="min-h-screen bg-[#fff8e1] font-sans text-[#1b2a5a]">
      <a href="#s7-main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:bg-white focus:px-4 focus:py-2">Skip to content</a>
      <DemoBar n="07" className="bg-[#1f3a8a] text-white" btnClass="rounded-full bg-[#ffd84d] text-[#1f3a8a]" />
      <header className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4">
        <a href="#s7-main" className={cn("text-3xl font-extrabold text-[#ff6fa5]", FOCUS)}>Rosa Bellweather</a>
        <nav aria-label="Sample site" className="flex flex-wrap gap-x-4">{NAV.map(([l, id]) => <a key={id} href={`#${id}`} className={cn("flex min-h-12 items-center text-base font-bold hover:text-[#ff6fa5]", FOCUS)}>{l}</a>)}</nav>
      </header>

      <main id="s7-main" tabIndex={-1} className="outline-none">
        <section aria-labelledby="s7-hero" className="relative overflow-hidden">
          <div aria-hidden="true" className="absolute -left-10 top-6 h-40 w-40 rounded-full bg-[#ffd84d]" /><div aria-hidden="true" className="absolute -right-10 bottom-0 h-56 w-56 rounded-full bg-[#ff6fa5]/40" /><div aria-hidden="true" className="absolute right-1/3 top-2 h-16 w-16 rounded-full bg-[#19b5a5]/60" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-5 py-12 md:grid-cols-2 md:py-20">
            <div>
              <p className="mb-2 inline-block rounded-full bg-white px-4 py-1 text-sm font-extrabold text-[#19b5a5]">Picture books for ages 3 to 12</p>
              <h1 id="s7-hero" className="text-5xl font-extrabold leading-[1.05] sm:text-7xl">Big adventures for little readers!</h1>
              <p className="mt-4 max-w-lg text-xl">Meet Pip, a very curious fox who loves the moon, folded paper and finding friends in unexpected places.</p>
              <div className="mt-6"><BuyRow sample="childrens" primaryClass={cn(BIG, "bg-[#ff6fa5] text-white")} btnClass={cn(BIG, "border-2 border-[#1f3a8a] bg-white")} noteClass="text-[#1b2a5a]" retailers={["Bookshop.org", "Amazon", "Your local bookshop"]} /></div>
              <p className="text-xs">Fictional author and books created for this demonstration.</p>
            </div>
            <Reveal><div className="mx-auto w-64 sm:w-72"><BookMockup tilt={-10}><CoverArt motif="moon" title="Pip and the Paper Moon" author="Rosa Bellweather" tag="A Picture Book" palette={MOON} /></BookMockup></div></Reveal>
          </div>
        </section>

        <section id="s7-books" aria-labelledby="s7-books-h" className="mx-auto max-w-6xl scroll-mt-6 px-5 py-14">
          <h2 id="s7-books-h" className="text-4xl font-extrabold sm:text-5xl">Pick your age</h2>
          <div role="group" aria-label="Filter books by age" className="mt-5 flex flex-wrap gap-3">{AGES.map((a) => <button key={a} type="button" aria-pressed={age === a} onClick={() => setAge(a)} className={cn(BIG, "border-2 border-[#1f3a8a]", age === a ? "bg-[#1f3a8a] text-white" : "bg-white")}>{a === "All ages" ? a : `Ages ${a}`}</button>)}</div>
          <p className="mt-3 text-sm" aria-live="polite">Showing {books.length} of {BOOKS.length} books.</p>
          <ul className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{books.map((b) => <li key={b.id} className="rounded-3xl bg-white p-4 shadow-lg"><CoverArt motif={b.motif} title={b.title} author="Rosa Bellweather" tag={`Ages ${b.ages}`} palette={b.pal} className="rounded-2xl" /><p className="mt-3 text-xl font-extrabold">{b.title}</p><p className="text-sm">{b.text}</p></li>)}</ul>
        </section>

        <section id="s7-read" aria-labelledby="s7-read-h" className="scroll-mt-6 bg-[#e6f7ff] px-5 py-14">
          <div className="mx-auto max-w-3xl text-center">
            <h2 id="s7-read-h" className="text-4xl font-extrabold sm:text-5xl">Read along with Pip</h2>
            <div className="mt-6 overflow-hidden rounded-3xl border-4 border-[#1f3a8a] bg-white">
              <svg viewBox="0 0 400 260" role="img" aria-label={`Illustration for page ${pg + 1}`} className="block w-full">{PAGES[pg]!.art}</svg>
              <p aria-live="polite" className="p-5 text-2xl font-bold leading-snug sm:text-3xl">{PAGES[pg]!.text}</p>
            </div>
            <div className="mt-4 flex items-center justify-center gap-4">
              <button type="button" aria-label="Previous page" disabled={pg === 0} onClick={() => setPg(pg - 1)} className={cn(BIG, "w-14 bg-[#ff6fa5] px-0 text-white disabled:opacity-40")}><ChevronLeft className="h-6 w-6" /></button>
              <span className="text-lg font-bold">Page {pg + 1} of {PAGES.length}</span>
              <button type="button" aria-label="Next page" disabled={pg === PAGES.length - 1} onClick={() => setPg(pg + 1)} className={cn(BIG, "w-14 bg-[#ff6fa5] px-0 text-white disabled:opacity-40")}><ChevronRight className="h-6 w-6" /></button>
            </div>
            <p className="mt-2 text-xs">Original sample story and illustrations created for this demo.</p>
          </div>
        </section>

        <section id="s7-adults" aria-labelledby="s7-adults-h" className="mx-auto grid max-w-6xl scroll-mt-6 gap-10 px-5 py-14 md:grid-cols-2">
          <div>
            <h2 id="s7-adults-h" className="text-4xl font-extrabold sm:text-5xl">For parents and teachers</h2>
            <ul className="mt-5 space-y-3 text-lg">{["Free printable activity sheets", "Classroom discussion questions", "Author visits, in person or online", "Reading levels and themes for every book"].map((t) => <li key={t} className="flex gap-3"><span aria-hidden="true" className="text-[#19b5a5]">✔</span>{t}</li>)}</ul>
            <div className="mt-6 max-w-xs"><Portrait name="Rosa Bellweather" skin="#e3b08d" hair="#c0562a" style="bun" shirt="#19b5a5" glasses bg={["#fff3b0", "#ffd84d"]} className="rounded-3xl" /><p className="mt-1 text-xs">Illustrated portrait, not a photograph.</p></div>
          </div>
          <form onSubmit={submit} noValidate className="rounded-3xl bg-white p-6 shadow-lg">
            {sent ? <p role="status" className="text-lg font-bold">Thank you! Demo only: nothing was sent. On a live site this reaches the author's inbox.</p> : <>
              <p className="text-2xl font-extrabold">Request a school visit</p>
              <div className="mt-3"><label htmlFor="s7-school" className="font-bold">School or library</label><input id="s7-school" value={form.school} onChange={(e) => setForm({ ...form, school: e.target.value })} aria-invalid={!!err.school} className={input} />{err.school && <p role="alert" className="text-red-700">{err.school}</p>}</div>
              <div className="mt-3"><label htmlFor="s7-email" className="font-bold">Email</label><input id="s7-email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} aria-invalid={!!err.email} className={input} />{err.email && <p role="alert" className="text-red-700">{err.email}</p>}</div>
              <div className="mt-3"><label htmlFor="s7-date" className="font-bold">Preferred month</label><input id="s7-date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className={input} placeholder="e.g. March" /></div>
              <button type="submit" className={cn(BIG, "mt-4 bg-[#ff6fa5] text-white")}>Send request</button>
            </>}
          </form>
        </section>

        <section id="s7-hello" aria-labelledby="s7-hello-h" className="mx-auto max-w-2xl scroll-mt-6 px-5 py-14 text-center">
          <h2 id="s7-hello-h" className="text-4xl font-extrabold sm:text-5xl">Join the Moon Club</h2>
          <p className="mt-3 text-lg">News, new books and free activity sheets for grown-ups to share.</p>
          <NewsletterDemo className="mt-6 text-left" inputClass="rounded-full border-2 border-[#1f3a8a]/40 bg-white px-5" buttonClass={cn(BIG, "bg-[#19b5a5] text-white")} />
        </section>
      </main>

      <AgencyCta n="07" heading="A website as fun as your stories." className="bg-[#ff6fa5] text-white" btnClass="rounded-full bg-white text-[#1b2a5a]" ghostClass="rounded-full border-2 border-white hover:bg-white/10" />
      <footer className="px-5 py-8 text-center text-xs">Demonstration concept by Literary Marketing. All authors, books, characters and artwork are fictional. Sample handle (not real): @rosabellweather</footer>
    </div>
  );
}
