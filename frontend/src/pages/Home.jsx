import { useRef } from "react";
import { Link } from "react-router-dom";
import Marquee from "react-fast-marquee";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Sparkles, TrendingUp, TrendingDown } from "lucide-react";
import { RevealLine, FadeUp } from "../components/Reveal";
import EnquiryForm from "../components/EnquiryForm";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../components/ui/tabs";
import {
  CALENDLY_URL, EMAIL, TICKER_ROWS, SERVICES, OUTCOME_TABS, ARTICLES, RESOURCES, IMAGES,
} from "../data/content";

const Eyebrow = ({ children, light = false }) => (
  <p className={`font-mono text-xs uppercase tracking-[0.25em] mb-6 ${light ? "text-mint" : "text-ink-mid"}`} data-testid="section-eyebrow">
    {children}
  </p>
);

function Hero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 120]);

  return (
    <section ref={ref} className="relative pt-40 pb-20 lg:pt-48 lg:pb-28 overflow-hidden" data-testid="hero-section">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
        <div className="lg:col-span-7">
          <FadeUp y={16}>
            <Eyebrow>CFO Services · Accounting Outsourcing</Eyebrow>
          </FadeUp>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.02] tracking-tight text-ink" data-testid="hero-headline">
            <RevealLine animateOnLoad delay={0.1}>Part-time CFO &amp;</RevealLine>
            <RevealLine animateOnLoad delay={0.22}>Accounting Services</RevealLine>
            <RevealLine animateOnLoad delay={0.34}>
              <span className="italic text-green">for Growing Businesses</span>
            </RevealLine>
          </h1>
          <FadeUp delay={0.5} y={20} className="mt-8 flex items-center gap-4">
            <span className="inline-flex items-center gap-2 border border-green/30 bg-green-lt text-green font-mono text-[11px] uppercase tracking-[0.2em] px-4 py-2 rounded-full" data-testid="hero-ai-tag">
              <Sparkles size={13} /> Powered by AI
            </span>
            <span className="text-sm text-ink-soft">The Outsourced Finance Team for Founder-Run Businesses</span>
          </FadeUp>
          <FadeUp delay={0.65} y={20} className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="hero-primary-cta"
              className="inline-flex items-center gap-2 bg-green text-white text-sm font-medium px-7 py-4 rounded-sm hover:bg-green-mid transition-colors duration-200"
            >
              Talk to us — it's free <ArrowUpRight size={15} />
            </a>
            <a href="#services" data-testid="hero-secondary-cta" className="inline-flex items-center gap-2 border border-rule text-ink text-sm font-medium px-7 py-4 rounded-sm hover:bg-green-lt transition-colors duration-200">
              See what we do <ArrowRight size={15} />
            </a>
          </FadeUp>
        </div>
        <div className="lg:col-span-5 hidden lg:block">
          <FadeUp delay={0.4} y={40}>
            <motion.div style={{ y: imgY }} className="relative">
              <div className="absolute -top-4 -left-4 w-full h-full border border-green/30 rounded-sm" />
              <img src={IMAGES.hero} alt="CFOSutra finance team workspace" className="relative w-full h-[420px] object-cover rounded-sm" data-testid="hero-image" />
              <div className="absolute bottom-5 left-5 bg-paper/90 backdrop-blur-md border border-rule rounded-sm px-5 py-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-soft">Books closed by</p>
                <p className="font-serif text-3xl text-green">The 5th<span className="text-base text-ink-mid">, every month</span></p>
              </div>
            </motion.div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

function Ticker() {
  return (
    <div className="border-y border-rule bg-green-lt/60 py-5 space-y-4 overflow-hidden" data-testid="services-ticker">
      {TICKER_ROWS.map((row, i) => (
        <Marquee key={i} speed={18 + i * 4} direction={i === 1 ? "right" : "left"} gradient={false} pauseOnHover>
          {row.map((item) => (
            <span key={item} className="mx-6 font-mono text-xs uppercase tracking-[0.25em] text-green whitespace-nowrap">
              {item} <span className="text-green/40 ml-12">·</span>
            </span>
          ))}
        </Marquee>
      ))}
    </div>
  );
}

function ServicesSection() {
  return (
    <section id="services" className="py-24 lg:py-32" data-testid="services-section">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <Eyebrow>What we do</Eyebrow>
        <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight text-ink mb-6">
          <RevealLine>Our Services.</RevealLine>
        </h2>
        <FadeUp className="max-w-xl text-ink-mid leading-relaxed mb-16">
          Four service areas. Each one built around a specific set of needs. Click any to see the full detail.
        </FadeUp>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-rule border border-rule">
          {SERVICES.map((s, i) => (
            <FadeUp key={s.slug} delay={i * 0.08} className="h-full">
              <Link
                to={`/services/${s.slug}`}
                data-testid={`service-card-${s.slug}`}
                className="group flex flex-col h-full bg-paper hover:bg-white p-10 lg:p-12 transition-colors duration-300"
              >
                <span className="font-mono text-xs text-ink-soft tracking-[0.2em] mb-8">{s.num}</span>
                <h3 className="font-serif text-3xl text-ink mb-4 group-hover:text-green transition-colors duration-300">{s.title}</h3>
                <p className="text-sm text-ink-mid leading-relaxed mb-8 flex-1">{s.desc}</p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {s.pills.map((p) => (
                    <span key={p} className="text-[11px] font-mono uppercase tracking-wider bg-green-lt text-green px-3 py-1 rounded-full">{p}</span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-green">
                  Explore <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1.5" />
                </span>
              </Link>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

function OutcomePanel({ tab }) {
  const maxBar = Math.max(...tab.bars.items.map(([, v]) => v));
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-8 grid grid-cols-2 gap-px bg-rule border border-rule rounded-sm overflow-hidden">
        {tab.metrics.map((m) => (
          <div key={m.label} className="bg-white p-6 lg:p-8" data-testid={`metric-${m.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-soft mb-3">{m.label}</p>
            <p className="font-serif text-3xl lg:text-4xl text-ink">{m.value}</p>
            <p className={`mt-2 inline-flex items-center gap-1 text-xs font-medium ${m.up ? "text-green" : "text-amber"}`}>
              {m.up ? <TrendingUp size={12} /> : <TrendingDown size={12} />} {m.delta}
            </p>
          </div>
        ))}
      </div>
      <div className="lg:col-span-4 flex flex-col gap-6">
        <div className="bg-white border border-rule rounded-sm p-6 flex-1">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-soft mb-5">{tab.bars.title}</p>
          <div className="space-y-4">
            {tab.bars.items.map(([label, v]) => (
              <div key={label}>
                <div className="flex justify-between text-xs text-ink-mid mb-1.5">
                  <span>{label}</span>
                  <span className="font-mono">{typeof v === "number" && v <= 100 ? `${v}%` : v}</span>
                </div>
                <div className="h-1.5 bg-green-lt rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-green rounded-full"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${(v / maxBar) * 100}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-forest grain relative text-paper rounded-sm p-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-mint mb-5">{tab.extra.title}</p>
          <div className="space-y-3">
            {tab.extra.items.map(([k, v]) => (
              <div key={k} className="flex justify-between text-sm">
                <span className="text-paper/70">{k}</span>
                <span className="font-mono text-mint">{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Outcomes() {
  return (
    <section className="py-24 lg:py-32 bg-white border-y border-rule" data-testid="outcomes-section">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <Eyebrow>What clients see</Eyebrow>
        <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight text-ink mb-16">
          <RevealLine>Your numbers, <span className="italic text-green">working for you.</span></RevealLine>
        </h2>
        <FadeUp>
          <Tabs defaultValue="d2c" data-testid="outcomes-tabs">
            <TabsList className="bg-transparent border-b border-rule rounded-none h-auto p-0 mb-10 gap-0">
              {OUTCOME_TABS.map((t) => (
                <TabsTrigger
                  key={t.id}
                  value={t.id}
                  data-testid={`outcome-tab-${t.id}`}
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-green data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-green px-6 py-3 text-sm font-medium text-ink-mid transition-colors duration-200"
                >
                  {t.label}
                </TabsTrigger>
              ))}
            </TabsList>
            {OUTCOME_TABS.map((t) => (
              <TabsContent key={t.id} value={t.id} className="mt-0">
                <OutcomePanel tab={t} />
              </TabsContent>
            ))}
          </Tabs>
          <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-soft">For representation purposes only</p>
        </FadeUp>
      </div>
    </section>
  );
}

const DIFFERENTIATORS = [
  { title: "Human team, modern tools", text: "We use the best tools available — so your work is better, faster. The technology amplifies the humans. The humans are still the story." },
  { title: "Business partner mindset", text: "We don't just close the books. We read them. Every month we flag what's changed, what needs attention, and what it means for your next quarter." },
  { title: "Structured for scale", text: "Whether you're at ₹2Cr or ₹200Cr, the process is the same — fast, consistent, and clean." },
];

function About() {
  return (
    <section id="about" className="py-24 lg:py-32" data-testid="about-section">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <Eyebrow>Who we are</Eyebrow>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-6">
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight text-ink mb-10">
              <RevealLine>The Team Behind</RevealLine>
              <RevealLine delay={0.12}><span className="italic text-green">CFOSutra.</span></RevealLine>
            </h2>
            <FadeUp className="space-y-5 text-ink-mid leading-relaxed text-[15px]">
              <p>CFOSutra was built on a simple belief: founders and operators deserve financial partners who speak their language, work at their pace, and care about the outcome — not just the compliance checkbox.</p>
              <p>We work with founder-run and owner-governed businesses across industries, turning unstructured processes and fragmented data into clear financial intelligence. Cash flow forecasts that actually reflect reality. P&L that tells a story. Books that close on time, every month.</p>
              <p>Our team uses modern accounting tools, structured workflows, and a relentless attention to detail — because good numbers come from rigorous process, not just good software. We automate the repetitive so our team spends time on analysis, not data entry.</p>
              <p className="text-ink font-medium">If you're looking for a firm that files your returns and disappears, we're not the right fit. If you want a team that thinks like a CFO, works like a partner, and shows up every month — let's talk.</p>
            </FadeUp>
            <FadeUp delay={0.15} className="mt-10">
              <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" data-testid="about-cta" className="inline-flex items-center gap-2 text-green font-medium text-sm border-b border-green/40 pb-1 hover:gap-3 transition-all duration-200">
                Book a free 30-minute call <ArrowRight size={15} />
              </a>
            </FadeUp>
          </div>
          <div className="lg:col-span-6">
            <FadeUp delay={0.1}>
              <div className="relative">
                <img src={IMAGES.founders} alt="CFOSutra founders" className="w-full h-72 object-cover rounded-sm" data-testid="founders-image" />
                <div className="absolute -bottom-6 left-6 bg-white border border-rule rounded-sm px-6 py-4 shadow-sm">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-soft mb-1">Founders</p>
                  <p className="font-serif text-xl text-ink">Ranjini Karthik · Madhurya Shankar</p>
                </div>
              </div>
            </FadeUp>
            <div className="mt-16 space-y-0">
              {DIFFERENTIATORS.map((d, i) => (
                <FadeUp key={d.title} delay={i * 0.08}>
                  <div className="flex gap-6 py-7 border-t border-rule last:border-b" data-testid={`differentiator-${i + 1}`}>
                    <span className="font-mono text-xs text-green pt-1 tracking-[0.2em]">0{i + 1}</span>
                    <div>
                      <h3 className="font-serif text-xl text-ink mb-2">{d.title}</h3>
                      <p className="text-sm text-ink-mid leading-relaxed">{d.text}</p>
                    </div>
                  </div>
                </FadeUp>
              ))}
            </div>
            <FadeUp delay={0.2} className="mt-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-soft">Built in Bengaluru. Serving companies worldwide. US · UK · Singapore · UAE · India</p>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}

function Insights() {
  return (
    <section id="insights" className="py-24 lg:py-32 bg-green-lt/40 border-y border-rule" data-testid="insights-section">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <Eyebrow>From Our Experience Working with Clients</Eyebrow>
        <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight text-ink mb-16">
          <RevealLine>Insights.</RevealLine>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-rule border border-rule">
          {ARTICLES.map((a, i) => (
            <FadeUp key={a.slug} delay={(i % 3) * 0.08} className="h-full">
              <Link to={`/insights/${a.slug}`} data-testid={`article-card-${a.slug}`} className="group flex flex-col h-full bg-paper hover:bg-white p-8 transition-colors duration-300">
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-green">{a.tag}</span>
                  <span className="font-mono text-[10px] text-ink-soft">{a.readTime}</span>
                </div>
                <h3 className="font-serif text-xl leading-snug text-ink mb-3 group-hover:text-green transition-colors duration-300 flex-none">{a.title}</h3>
                <p className="text-sm text-ink-mid leading-relaxed flex-1">{a.excerpt}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-xs font-medium text-green uppercase tracking-wider">
                  Read <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

function Resources() {
  return (
    <section id="resources" className="py-24 lg:py-32" data-testid="resources-section">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <Eyebrow>Founder's toolkit</Eyebrow>
        <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight text-ink mb-16">
          <RevealLine><span className="italic text-green">Try Our Free Tools.</span></RevealLine>
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {RESOURCES.map((r, i) => (
            <FadeUp key={r.slug} delay={i * 0.1} className="h-full">
              <Link to={r.slug} data-testid={`resource-card-${r.slug.split("/").pop()}`} className="group flex flex-col h-full bg-white border border-rule rounded-sm p-10 hover:border-green/50 hover:-translate-y-1 hover:shadow-sm transition-all duration-300">
                <div className="flex items-center justify-between mb-8">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-soft">{r.kind}</span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-green bg-green-lt px-3 py-1 rounded-full">{r.status}</span>
                </div>
                <h3 className="font-serif text-2xl text-ink mb-4 group-hover:text-green transition-colors duration-300">{r.title}</h3>
                <p className="text-sm text-ink-mid leading-relaxed mb-8 flex-1">{r.desc}</p>
                <ul className="space-y-2 mb-8">
                  {r.features.map((f) => (
                    <li key={f} className="text-xs text-ink-mid flex items-center gap-2">
                      <span className="w-1 h-1 bg-green rounded-full" /> {f}
                    </li>
                  ))}
                </ul>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-green">
                  Open tool <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1.5" />
                </span>
              </Link>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-24 lg:py-32 bg-white border-t border-rule" data-testid="contact-section">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div className="lg:col-span-5">
          <Eyebrow>Contact</Eyebrow>
          <h2 className="font-serif text-4xl sm:text-5xl tracking-tight text-ink mb-6">
            <RevealLine>An honest conversation</RevealLine>
            <RevealLine delay={0.1}><span className="italic text-green">about your finances.</span></RevealLine>
          </h2>
          <FadeUp className="text-ink-mid text-sm leading-relaxed mb-10 max-w-md">
            Schedule a free 30-minute call, drop us an email, or send the form — whichever suits you. We reply within one business day.
          </FadeUp>
          <FadeUp delay={0.1} className="space-y-4">
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" data-testid="contact-calendly-btn" className="inline-flex items-center gap-2 bg-green text-white text-sm font-medium px-7 py-4 rounded-sm hover:bg-green-mid transition-colors duration-200">
              Book a free 30-minute call <ArrowUpRight size={15} />
            </a>
            <p className="font-mono text-xs text-ink-soft">
              <a href={`mailto:${EMAIL}`} className="text-green hover:underline" data-testid="contact-email-link">{EMAIL}</a>
              {" "}· Bengaluru, India
            </p>
          </FadeUp>
        </div>
        <div className="lg:col-span-7">
          <FadeUp delay={0.15}>
            <div className="bg-paper border border-rule rounded-sm p-8 lg:p-12">
              <EnquiryForm source="contact-section" />
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main>
      <Hero />
      <Ticker />
      <ServicesSection />
      <Outcomes />
      <About />
      <Insights />
      <Resources />
      <Contact />
    </main>
  );
}
