import { useMemo, useState } from "react";
import {
  ArrowUpRight, ArrowRight, Search, Sparkles, Globe2, MousePointerClick,
  Check, Plus, Minus, TrendingUp, BarChart3, FileSearch, PenLine, Link2, Gauge,
} from "lucide-react";

type ImageAsset = {
  src: string;
  srcSet?: string;
  sizes?: string;
  width: number;
  height: number;
};

type Props = {
  dashboardImg: ImageAsset;
  teamImg: ImageAsset;
  magnifyImg: ImageAsset;
};

const SERVICES = [
  {
    id: "seo", icon: Search, code: "01 / SEO",
    name: "Search Engine Optimisation",
    headline: "Rank where buyers are already looking.",
    body: "Technical fixes, keyword strategy and content built around real search intent — so your pages climb Google and stay there.",
    points: ["Technical audit & site fixes", "Keyword & competitor research", "On-page optimisation", "Authority link building"],
  },
  {
    id: "aeo", icon: Sparkles, code: "02 / AEO",
    name: "Answer Engine Optimisation",
    headline: "Be the answer, not just a result.",
    body: "Structured, direct answers formatted for featured snippets, voice search and AI overviews — the places clicks now start.",
    points: ["Snippet & FAQ structuring", "Schema markup", "Question-led content", "Voice-search readiness"],
  },
  {
    id: "geo", icon: Globe2, code: "03 / GEO",
    name: "Generative Engine Optimisation",
    headline: "Get cited by AI assistants.",
    body: "ChatGPT, Gemini and Perplexity recommend brands they can verify. We make your business the source they quote.",
    points: ["AI citation audit", "Entity & brand signals", "Expert-led content", "Review & mention building"],
  },
  {
    id: "ctr", icon: MousePointerClick, code: "04 / CTR",
    name: "Click-Through Optimisation",
    headline: "Turn rankings into revenue.",
    body: "Titles, descriptions and rich results tested and refined so more of the people who see you actually click through.",
    points: ["Title & meta testing", "Rich result setup", "SERP appearance audits", "Landing-page alignment"],
  },
] as const;

const DELIVERABLES = [
  { id: "audit", icon: FileSearch, label: "Full SEO audit", note: "Technical, content & competitor review" },
  { id: "content", icon: PenLine, label: "Content that ranks", note: "Articles & landing pages, monthly" },
  { id: "links", icon: Link2, label: "Link building", note: "Relevant, editorial placements" },
  { id: "speed", icon: Gauge, label: "Speed & Core Web Vitals", note: "Faster pages, better rankings" },
  { id: "ai", icon: Sparkles, label: "AI visibility (AEO + GEO)", note: "Citations in AI answers" },
  { id: "report", icon: BarChart3, label: "Monthly growth report", note: "Rankings, traffic & conversions" },
];

const PROCESS = [
  { n: "01", title: "Audit", body: "We crawl your site, study competitors and map every gap between you and page one." },
  { n: "02", title: "Strategy", body: "A prioritised roadmap: quick wins first, then the content and authority that compound." },
  { n: "03", title: "Execute", body: "Fixes, content and links shipped every month — no six-month silence, no jargon decks." },
  { n: "04", title: "Grow", body: "Rankings, traffic and enquiries tracked in one clear report. Then we push further." },
];

const PACKAGES = [
  { id: "launch", name: "Launch", for: "New sites & local businesses", features: ["Technical audit & fixes", "10 target keywords", "2 content pieces / month", "Google Business Profile", "Monthly report"] },
  { id: "growth", name: "Growth", for: "Businesses ready to scale", features: ["Everything in Launch", "30 target keywords", "6 content pieces / month", "Link building campaign", "AEO + GEO visibility", "CTR testing"] },
  { id: "dominate", name: "Dominate", for: "Competitive national markets", features: ["Everything in Growth", "Unlimited keyword tracking", "12 content pieces / month", "Digital PR & authority links", "Dedicated strategist", "Weekly reporting"] },
];

const FAQS = [
  { q: "How long before SEO shows results?", a: "Most sites see movement in 6–12 weeks, with compounding gains from month four. Technical fixes and CTR work often lift clicks sooner, while content and links build the long-term lead." },
  { q: "What is the difference between SEO, AEO and GEO?", a: "SEO gets you ranked in Google's results. AEO gets you chosen as the direct answer in snippets and voice search. GEO gets you cited and recommended inside AI assistants like ChatGPT and Gemini. We run all three together." },
  { q: "Do you guarantee first place on Google?", a: "No honest agency can — Google controls the results. What we guarantee is transparent work, a clear roadmap, and reporting tied to traffic and enquiries, not vanity metrics." },
  { q: "What do you need from us to start?", a: "Access to your website and analytics, plus 30 minutes to talk about your customers. We handle the research, fixes, content and reporting from there." },
];

const money = (v: number) =>
  v.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export default function LandingPage({ dashboardImg, teamImg, magnifyImg }: Props) {
  const [service, setService] = useState<(typeof SERVICES)[number]>(SERVICES[0]);
  const [picked, setPicked] = useState<string[]>(["audit", "content", "ai"]);
  const [plan, setPlan] = useState("growth");
  const [openFaq, setOpenFaq] = useState(0);
  const [visitors, setVisitors] = useState(4000);
  const [conv, setConv] = useState(2.5);
  const [value, setValue] = useState(180);

  const toggle = (id: string) =>
    setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  const months = useMemo(() => {
    const growth = [1, 1.18, 1.42, 1.74, 2.15, 2.65];
    return growth.map((g, i) => ({
      label: `M${i + 1}`,
      revenue: visitors * g * (conv / 100) * value,
      traffic: Math.round(visitors * g),
    }));
  }, [visitors, conv, value]);
  const maxRev = months[months.length - 1].revenue;
  const nowRev = months[0].revenue;

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div
      data-safe-area-inset-root
      className="min-h-screen overflow-x-clip bg-[var(--bg)] text-[var(--ink)]"
      style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)" }}
    >
      {/* Header */}
      <header
        data-safe-area-sticky-top
        className="sticky z-40 border-b border-[var(--line)] bg-[color-mix(in_srgb,var(--bg)_88%,transparent)] backdrop-blur-md"
        style={{ top: "var(--safe-area-inset-top)" }}
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-5 py-3.5">
          <span className="font-display flex items-center gap-2 text-lg font-bold tracking-tight">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-[var(--lime)] text-[var(--bg)]"><TrendingUp size={18} strokeWidth={2.6} /></span>
            Rank<span className="text-[var(--lime)]">Rise</span>
          </span>
          <nav className="order-3 flex w-full gap-5 text-sm text-[var(--muted)] sm:order-none sm:w-auto sm:flex-1 sm:justify-center" aria-label="Primary">
            {[["Services", "services"], ["Process", "process"], ["Packages", "packages"], ["FAQ", "faq"]].map(([label, id]) => (
              <button key={id} type="button" onClick={() => scrollTo(id)} className="py-1 transition hover:text-[var(--ink)]">{label}</button>
            ))}
          </nav>
          <button type="button" onClick={() => scrollTo("builder")} className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-[var(--lime)] px-4 py-2 text-sm font-semibold text-[var(--bg)] transition hover:brightness-110 sm:ml-0">
            Free audit <ArrowUpRight size={16} />
          </button>
        </div>
      </header>

      {/* Hero */}
      <main id="main-content">
      <section className="relative mx-auto max-w-6xl px-5 pt-12 sm:pt-20">
        <div aria-hidden className="pointer-events-none absolute -top-10 right-0 h-72 w-72 rounded-full bg-[#ddd4ff] opacity-70 blur-[100px]" />
        <p className="rise font-display text-sm font-semibold uppercase tracking-[0.22em] text-[var(--lime)]">SEO · AEO · GEO · CTR</p>
        <h1 className="rise font-display mt-4 max-w-3xl text-[clamp(2.6rem,9vw,5.2rem)] font-bold leading-[0.98] tracking-tight">
          Get found first. <span className="text-[var(--violet)]">Everywhere</span> people search.
        </h1>
        <p className="rise mt-6 max-w-xl text-lg leading-relaxed text-[var(--muted)]">
          We help businesses rank on Google, win the featured answer, and get cited by AI assistants — then turn that visibility into enquiries and sales.
        </p>
        <div className="rise mt-8 flex flex-wrap gap-3">
          <button type="button" onClick={() => scrollTo("builder")} className="inline-flex items-center gap-2 rounded-full bg-[var(--lime)] px-6 py-3.5 font-semibold text-[var(--bg)] transition hover:brightness-110">
            Build my growth plan <ArrowRight size={18} />
          </button>
          <button type="button" onClick={() => scrollTo("services")} className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-6 py-3.5 font-semibold transition hover:border-[var(--violet)]">
            Explore services
          </button>
        </div>

        <figure className="rise relative mt-12 overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--surface)] shadow-[0_24px_60px_-28px_rgba(70,100,50,0.35)]">
          <img
            src={dashboardImg.src}
            srcSet={dashboardImg.srcSet}
            sizes={dashboardImg.sizes}
            width={dashboardImg.width}
            height={dashboardImg.height}
            alt="Light SEO analytics dashboard with rising growth charts and ranking panels"
            className="aspect-[16/10] w-full object-cover sm:aspect-[21/9]"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
          <figcaption className="absolute bottom-4 left-4 flex flex-wrap gap-2">
            {["Rankings ↑", "AI citations ↑", "Clicks ↑"].map((t) => (
              <span key={t} className="rounded-full bg-white/90 px-3.5 py-1.5 text-sm font-semibold text-[var(--lime)] shadow-sm backdrop-blur">{t}</span>
            ))}
          </figcaption>
        </figure>
      </section>

      {/* Keyword strip */}
      <div className="mt-14 border-y border-[var(--line)] py-4">
        <ul className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-3 gap-y-2 px-5">
          {["Technical SEO", "AI Search Visibility", "Content Strategy", "Link Building", "Local SEO", "CTR Testing", "E-commerce SEO", "Analytics"].map((w) => (
            <li key={w} className="font-display text-sm font-semibold uppercase tracking-widest text-[var(--muted)]">
              {w} <span className="ml-3 text-[var(--lime)]">✦</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Services */}
      <section id="services" className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
        <h2 className="font-display text-[clamp(1.9rem,5.5vw,3rem)] font-bold tracking-tight">Four ways we make you unmissable</h2>
        <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Services">
          {SERVICES.map((s) => (
            <button
              key={s.id} type="button" role="tab" aria-selected={service.id === s.id} onClick={() => setService(s)}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-display font-semibold transition ${service.id === s.id ? "bg-[var(--lime)] text-[var(--bg)]" : "border border-[var(--line)] text-[var(--muted)] hover:text-[var(--ink)]"}`}
            >
              <s.icon size={17} /> {s.id.toUpperCase()}
            </button>
          ))}
        </div>

        <div key={service.id} className="rise mt-8 grid gap-8 rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-[0_18px_45px_-30px_rgba(70,100,50,0.4)] sm:p-10 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <p className="font-display text-sm font-semibold tracking-[0.2em] text-[var(--violet)]">{service.code}</p>
            <h3 className="font-display mt-3 text-[clamp(1.6rem,4.5vw,2.4rem)] font-bold leading-tight">{service.headline}</h3>
            <p className="mt-4 leading-relaxed text-[var(--muted)]">{service.body}</p>
            <p className="mt-2 text-sm font-medium text-[var(--ink)]">{service.name}</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {service.points.map((p) => (
                <li key={p} className="flex items-start gap-2.5 text-[15px]">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[var(--lime)] text-[var(--bg)]"><Check size={13} strokeWidth={3} /></span>{p}
                </li>
              ))}
            </ul>
          </div>
          <img
            src={magnifyImg.src}
            srcSet={magnifyImg.srcSet}
            sizes={magnifyImg.sizes}
            width={magnifyImg.width}
            height={magnifyImg.height}
            alt="Glass magnifying glass over ascending pastel search ranking charts"
            className="h-full min-h-56 w-full rounded-2xl object-cover"
            loading="lazy"
            decoding="async"
          />
        </div>
      </section>

      {/* Estimator */}
      <section className="border-y border-[var(--line)] bg-[var(--surface)]">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:py-20 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-[clamp(1.9rem,5.5vw,3rem)] font-bold leading-tight tracking-tight">What is page one worth to you?</h2>
            <p className="mt-4 max-w-md leading-relaxed text-[var(--muted)]">Drag the sliders to your numbers. The chart sketches six months of compounding search growth — an illustration, not a promise.</p>
            <div className="mt-8 space-y-6">
              {[
                { label: "Monthly visitors today", val: visitors.toLocaleString(), min: 500, max: 50000, step: 500, v: visitors, set: setVisitors },
                { label: "Conversion rate", val: `${conv.toFixed(1)}%`, min: 0.5, max: 10, step: 0.1, v: conv, set: setConv },
                { label: "Average sale value", val: money(value), min: 20, max: 2000, step: 10, v: value, set: setValue },
              ].map((s) => (
                <label key={s.label} className="block">
                  <span className="flex items-baseline justify-between gap-4 text-sm">
                    <span className="text-[var(--muted)]">{s.label}</span>
                    <span className="font-display text-lg font-bold text-[var(--lime)]">{s.val}</span>
                  </span>
                  <input type="range" className="mt-2 w-full" min={s.min} max={s.max} step={s.step} value={s.v} onChange={(e) => s.set(Number(e.target.value))} />
                </label>
              ))}
            </div>
          </div>
          <div className="flex flex-col justify-end">
            <div className="flex h-56 items-end gap-2 sm:gap-3" aria-hidden>
              {months.map((m, i) => (
                <div key={m.label} className="flex flex-1 flex-col items-center gap-2">
                  <div
                    className={`w-full rounded-t-xl transition-all duration-500 ${i === months.length - 1 ? "bg-[var(--lime)]" : "bg-[var(--violet)]"}`}
                    style={{ height: `${Math.max(8, (m.revenue / maxRev) * 190)}px`, opacity: 0.45 + i * 0.11 }}
                  />
                  <span className="text-xs text-[var(--muted)]">{m.label}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-4">
                <p className="text-sm text-[var(--muted)]">Revenue from search today</p>
                <p className="font-display mt-1 text-2xl font-bold">{money(nowRev)}<span className="text-sm font-medium text-[var(--muted)]">/mo</span></p>
              </div>
              <div className="rounded-2xl border border-[var(--lime)]/40 bg-[var(--surface2)] p-4">
                <p className="text-sm text-[var(--muted)]">Month six, illustrated</p>
                <p className="font-display mt-1 text-2xl font-bold text-[var(--lime)]">{money(maxRev)}<span className="text-sm font-medium text-[var(--muted)]">/mo</span></p>
              </div>
            </div>
            <p className="mt-3 text-sm text-[var(--muted)]">That is {months[5].traffic.toLocaleString()} monthly visitors by month six in this scenario.</p>
          </div>
        </div>
      </section>

      {/* Process + team */}
      <section id="process" className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <img
            src={teamImg.src}
            srcSet={teamImg.srcSet}
            sizes={teamImg.sizes}
            width={teamImg.width}
            height={teamImg.height}
            alt="Our team reviewing an upward traffic graph on a large analytics screen"
            className="aspect-[4/3] w-full rounded-3xl border border-[var(--line)] object-cover shadow-[0_18px_45px_-30px_rgba(70,100,50,0.4)]"
            loading="lazy"
            decoding="async"
          />
          <div>
            <h2 className="font-display text-[clamp(1.9rem,5.5vw,3rem)] font-bold tracking-tight">A clear process, reported in plain English</h2>
            <ol className="mt-8 divide-y divide-[var(--line)]">
              {PROCESS.map((p) => (
                <li key={p.n} className="flex gap-5 py-5">
                  <span className="font-display text-lg font-bold text-[var(--violet)]">{p.n}</span>
                  <div>
                    <h3 className="font-display text-lg font-semibold">{p.title}</h3>
                    <p className="mt-1 leading-relaxed text-[var(--muted)]">{p.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Plan builder */}
      <section id="builder" className="border-y border-[var(--line)] bg-[var(--surface)]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <h2 className="font-display text-[clamp(1.9rem,5.5vw,3rem)] font-bold tracking-tight">Build your growth plan</h2>
          <p className="mt-3 max-w-lg text-[var(--muted)]">Tap what your business needs. Your plan summary updates as you go — bring it to your free audit call.</p>
          <div className="mt-9 grid gap-8 lg:grid-cols-[1.5fr_1fr]">
            <div className="grid gap-3 sm:grid-cols-2">
              {DELIVERABLES.map((d) => {
                const on = picked.includes(d.id);
                return (
                  <button key={d.id} type="button" onClick={() => toggle(d.id)} aria-pressed={on}
                    className={`rounded-2xl border p-5 text-left transition ${on ? "border-[var(--lime)] bg-[var(--surface2)]" : "border-[var(--line)] hover:border-[var(--violet)]"}`}>
                    <span className="flex items-center justify-between">
                      <d.icon size={22} className={on ? "text-[var(--lime)]" : "text-[var(--violet)]"} />
                      <span className={`grid h-6 w-6 place-items-center rounded-full ${on ? "bg-[var(--lime)] text-[var(--bg)]" : "border border-[var(--line)] text-[var(--muted)]"}`}>
                        {on ? <Check size={14} strokeWidth={3} /> : <Plus size={14} />}
                      </span>
                    </span>
                    <span className="font-display mt-3 block font-semibold">{d.label}</span>
                    <span className="mt-1 block text-sm text-[var(--muted)]">{d.note}</span>
                  </button>
                );
              })}
            </div>
            <aside className="h-fit rounded-3xl bg-[var(--lime)] p-6 text-[var(--bg)] lg:sticky lg:top-24" aria-label="Selected plan summary">
              <p className="font-display text-sm font-bold uppercase tracking-[0.18em]">Your plan</p>
              {picked.length === 0 ? (
                <p className="mt-4 font-medium">Nothing selected yet — tap a card to start.</p>
              ) : (
                <ul className="mt-4 space-y-2.5">
                  {DELIVERABLES.filter((d) => picked.includes(d.id)).map((d) => (
                    <li key={d.id} className="flex items-center gap-2 font-medium"><Check size={17} strokeWidth={3} />{d.label}</li>
                  ))}
                </ul>
              )}
              <p className="mt-5 border-t border-white/30 pt-4 text-sm font-medium">
                {picked.length} of {DELIVERABLES.length} services selected · Package: {PACKAGES.find((p) => p.id === plan)?.name}
              </p>
              <button type="button" onClick={() => scrollTo("packages")} className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--bg)] px-5 py-3 font-semibold text-[var(--ink)] transition hover:opacity-85">
                Match it to a package <ArrowRight size={17} />
              </button>
            </aside>
          </div>
        </div>
      </section>

      {/* Packages */}
      <section id="packages" className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
        <h2 className="font-display text-[clamp(1.9rem,5.5vw,3rem)] font-bold tracking-tight">Packages that scale with you</h2>
        <p className="mt-3 text-[var(--muted)]">Select a package to add it to your plan summary above. Final pricing follows your free audit — no lock-in contracts.</p>
        <div className="mt-9 grid gap-4 md:grid-cols-3">
          {PACKAGES.map((p) => {
            const on = plan === p.id;
            return (
              <button key={p.id} type="button" onClick={() => setPlan(p.id)} aria-pressed={on}
                className={`rounded-3xl border p-6 text-left shadow-[0_14px_35px_-28px_rgba(70,100,50,0.45)] transition ${on ? "border-[var(--lime)] bg-[var(--surface2)]" : "border-[var(--line)] bg-[var(--surface)] hover:border-[var(--violet)]"}`}>
                <span className="flex items-center justify-between">
                  <span className="font-display text-2xl font-bold">{p.name}</span>
                  {on && <span className="rounded-full bg-[var(--lime)] px-3 py-1 text-xs font-bold text-[var(--bg)]">SELECTED</span>}
                </span>
                <span className="mt-1 block text-sm text-[var(--muted)]">{p.for}</span>
                <span className="mt-5 block space-y-2.5">
                  {p.features.map((f) => (
                    <span key={f} className="flex items-start gap-2.5 text-[15px]">
                      <Check size={16} strokeWidth={3} className="mt-0.5 shrink-0 text-[var(--lime)]" />{f}
                    </span>
                  ))}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-3xl px-5 pb-16 sm:pb-24">
        <h2 className="font-display text-[clamp(1.9rem,5.5vw,3rem)] font-bold tracking-tight">Questions, answered</h2>
        <div className="mt-8 divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {FAQS.map((f, i) => (
            <div key={f.q}>
              <button type="button" onClick={() => setOpenFaq(openFaq === i ? -1 : i)} aria-expanded={openFaq === i}
                className="flex w-full items-center justify-between gap-4 py-5 text-left">
                <span className="font-display text-lg font-semibold">{f.q}</span>
                {openFaq === i ? <Minus className="shrink-0 text-[var(--lime)]" /> : <Plus className="shrink-0 text-[var(--muted)]" />}
              </button>
              {openFaq === i && <p className="rise pb-6 leading-relaxed text-[var(--muted)]">{f.a}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-5 pb-16 sm:pb-20">
        <div className="relative overflow-hidden rounded-3xl border border-[var(--line)] bg-[linear-gradient(135deg,#eae5ff,#eef7dc)] px-6 py-14 text-center sm:px-12">
          <div aria-hidden className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-[#c6f24e] opacity-40 blur-[80px]" />
          <h2 className="font-display relative mx-auto max-w-2xl text-[clamp(2rem,6vw,3.4rem)] font-bold leading-tight tracking-tight">
            Your competitors are ranking. Time to outrank them.
          </h2>
          <p className="relative mx-auto mt-4 max-w-md text-[var(--muted)]">Start with a free audit of your site, your keywords and your AI visibility.</p>
          <button type="button" onClick={() => scrollTo("builder")} className="relative mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--lime)] px-7 py-3.5 font-semibold text-[var(--bg)] transition hover:brightness-110">
            Start my free audit <ArrowUpRight size={18} />
          </button>
        </div>
        <footer className="flex flex-wrap items-center justify-between gap-3 py-8 text-sm text-[var(--muted)]">
          <span className="font-display font-bold text-[var(--ink)]">Rank<span className="text-[var(--lime)]">Rise</span></span>
          <span>SEO · AEO · GEO · CTR — search visibility that compounds.</span>
        </footer>
      </section>
      </main>
    </div>
  );
}
