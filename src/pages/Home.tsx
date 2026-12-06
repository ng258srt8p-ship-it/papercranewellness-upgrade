import { useCallback, useEffect, useState } from "react";
import { Link } from "../lib/router";
import { img } from "../assets/images";
import { CTA, Card, Eyebrow, Reveal, Shell, TextLink, WidgetButton } from "../components/ui";
import { healing, specialties, testimonials } from "../data/site";
import { loadCmsContent } from "../lib/content";

/** CMS-driven notice strip above the hero; hidden when no announcement is set. */
const ANNOUNCEMENT_DISMISS_KEY = "pc-announcement-dismissed";

function AnnouncementBar() {
  const [text, setText] = useState<string | null>(null);
  const [dismissed, setDismissed] = useState(() => {
    try {
      return sessionStorage.getItem(ANNOUNCEMENT_DISMISS_KEY) === "1";
    } catch {
      return false;
    }
  });
  useEffect(() => {
    let live = true;
    void loadCmsContent().then((c) => {
      if (live && c.announcement?.text) setText(c.announcement.text);
    });
    return () => {
      live = false;
    };
  }, []);
  // Publish the bar's height so the fixed header can sit below it (see Nav.tsx).
  const publishRef = useCallback((el: HTMLDivElement | null) => {
    const root = document.documentElement;
    const prop = "--announcement-h";
    if (el) {
      const set = () => root.style.setProperty(prop, `${el.offsetHeight}px`);
      set();
      const ro = new ResizeObserver(set);
      ro.observe(el);
      return () => {
        ro.disconnect();
        root.style.removeProperty(prop);
      };
    }
    if (!root.querySelector(".announcement-bar")) root.style.removeProperty(prop);
    return undefined;
  }, []);
  if (!text || dismissed) return null;
  return (
    <div ref={publishRef} className="announcement-bar announcement-in relative bg-navy text-mist">
      <div className="mx-auto max-w-6xl px-12 py-2.5 text-center text-[0.8125rem] leading-relaxed tracking-wide text-mist/85">
        {text}
      </div>
      <button
        type="button"
        onClick={() => {
          try {
            sessionStorage.setItem(ANNOUNCEMENT_DISMISS_KEY, "1");
          } catch {
            /* private mode: dismiss for this view only */
          }
          setDismissed(true);
        }}
        aria-label="Dismiss announcement"
        className="absolute right-1 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-mist/60 transition-colors duration-300 hover:bg-white/10 hover:text-mist"
      >
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}

function Hero() {
  const [y, setY] = useState(0);
  useEffect(() => {
    const onScroll = () => setY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="relative overflow-hidden bg-paper pt-28 pb-20 md:pt-44 md:pb-28">
      {/* Decorative background gradient */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-60 -right-40 h-[48rem] w-[48rem] rounded-full opacity-50 blur-3xl"
        style={{ background: "radial-gradient(circle,#F0F4EE 0%,rgba(251,250,246,0) 70%)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 -left-40 h-[36rem] w-[36rem] rounded-full opacity-40 blur-3xl"
        style={{ background: "radial-gradient(circle,#6B7C5420 0%,transparent 70%)" }}
      />

      <Shell className="relative">
        <div className="grid gap-y-14 lg:grid-cols-12 lg:gap-x-12">
          {/* Left column: text */}
          <div className="lg:col-span-7 lg:pt-4">
            <Reveal>
              <Eyebrow>Counseling in Mount Pleasant, SC &bull; Virtual across South Carolina</Eyebrow>
            </Reveal>

            {/* Three-line lockup: tiered clamp keeps each authored line on one
                line at every width ≥320px (line 1 is 7.47em wide; a single
                vw-based size orphans "have" on desktop AND mobile). */}
            <h1 className="display mt-8 text-[clamp(2.25rem,10.8vw,3.5rem)] text-navy md:text-[clamp(3rem,8vw,4.4rem)] lg:text-[clamp(3.8rem,6.3vw,5.6rem)]">
              <Reveal as="span" variant="clip" className="block">
                Things don&apos;t have
              </Reveal>
              <Reveal as="span" variant="clip" delay={90} className="block pl-[0.04em] italic text-sage">
                to stay this way
              </Reveal>
              <Reveal as="span" variant="clip" delay={180} className="block">
                forever.
              </Reveal>
            </h1>

            <Reveal delay={270}>
              <p className="mt-8 max-w-xl text-[1.1rem] leading-[1.75] text-navy/65 pretty md:text-[1.2rem]">
                It&apos;s like running in place &mdash; the same struggle, day after day. And it&apos;s exhausting. Whether it&apos;s memories that ambush your peace, feeling like an outsider in everyday conversations, or constantly battling self-doubt and burnout &mdash; these aren&apos;t just minor annoyances.
              </p>
            </Reveal>

            <Reveal delay={360}>
              <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
                <WidgetButton>Book a free consultation</WidgetButton>
                <TextLink
                  to="/specialties"
                  className="py-3 text-navy/60 hover:text-navy"
                >
                  Explore Areas of Interest
                </TextLink>
              </div>
            </Reveal>
          </div>

          {/* Right column: portrait */}
          <div className="relative lg:col-span-5">
            <Reveal delay={180} className="relative">
              <div className="relative aspect-[5/4] overflow-hidden rounded-[6px] bg-mist shadow-2xl shadow-navy/10">
                <img
                  src={img.office}
                  alt="The Paper Crane Wellness therapy space in Mount Pleasant, SC"
                  className="h-full w-full object-cover object-center"
                  // Cap the drift at 2.5% of the image box — scale(1.06) only
                  // leaves ~3% bleed above/below, and an uncapped scrollY *
                  // 0.03 outran it on tall mobile heroes, exposing the bg-mist
                  // container as a gray bar.
                  style={{ transform: `translate3d(0, calc(min(${y * 0.03}px, 2.5%) * -1), 0) scale(1.06)` }}
                />
              </div>
            </Reveal>
          </div>
        </div>
      </Shell>
    </section>
  );
}

function ItDoesntHaveToBe() {
  return (
    <section className="relative bg-mist py-20 md:py-28">
      <Shell>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="display text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.08] text-navy balance">
              Life can be better.
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="text-[1.0625rem] leading-[1.8] text-navy/70 pretty">
              Imagine a day when sudden noises don&apos;t send your heart racing, or when you can chat at a coffee shop without rehearsing every sentence in your head. Picture yourself managing work deadlines with ease, or planning a weekend getaway without the crippling anxiety of &ldquo;what if.&rdquo;
            </p>
            <p className="mt-6 text-[1.0625rem] leading-[1.8] text-navy/70 pretty">
              Therapy is about making these scenarios a reality, turning overwhelming days into manageable, even enjoyable moments.
            </p>
          </div>
        </div>
      </Shell>
    </section>
  );
}

function WelcomeSection() {
  return (
    <section className="bg-paper py-20 md:py-28">
      <Shell>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <h2 className="display text-[clamp(2rem,4.2vw,3.2rem)] leading-[1.08] text-navy balance">
              You&apos;re welcome here. And you&apos;re enough.
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="max-w-lg text-[1.0625rem] leading-[1.8] text-navy/68 pretty">
              In our sessions you&apos;ll find a space where you can feel genuinely understood. I&apos;m Rebekah Tozer, the owner and therapist here. With me, therapy isn&apos;t a sterile set of protocols; it&apos;s a dynamic, personal journey tailored to your specific needs.
            </p>
            <p className="mt-5 max-w-lg text-[1.0625rem] leading-[1.8] text-navy/68 pretty">
              I&apos;m here with practical strategies designed to fit your life, not the other way around.
            </p>
            <div className="mt-9">
              <TextLink to="/about" className="text-navy/70 hover:text-navy">
                More about Rebekah
              </TextLink>
            </div>
          </div>
        </div>
      </Shell>
    </section>
  );
}

// Home-only "How can I help?" cards beyond the trauma specialty (client batch 2).
const HELP_EXTRA = [
  { to: "/individual", title: "Support for depression and anxiety", short: "If depression weighs on your days or anxiety keeps your mind racing, I use Cognitive Behavioral Therapy and Motivational Interviewing to help you loosen stuck patterns and find steadier footing." },
  { to: "/individual", title: "Support through whatever life throws at you", short: "Transitions, losses, and hard seasons call for steady support. Together we navigate the challenges and changes in front of you, and build a life that feels like yours." },
];

function SpecialtiesSection() {
  const helpCards = [
    ...specialties.filter((s) => s.slug === "/trauma").map(({ slug, title, short }) => ({ to: slug, title, short })),
    ...HELP_EXTRA,
  ];

  return (
    <section className="border-y border-navy/10 bg-paper py-20 md:py-28">
      <Shell>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="display text-[clamp(2.2rem,5vw,3.8rem)] text-navy balance">
              How can I help?
            </h2>
          </div>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {helpCards.map((s) => (
            <Link key={s.to} to={s.to} className="block h-full">
              <Card className="flex h-full flex-col">
                <div className="flex items-start justify-end">
                  <span className="grid h-9 w-9 place-items-center rounded-full border border-navy/10 text-navy/40 transition-[background-color,border-color,color] duration-300 group-hover:border-sage group-hover:bg-sage group-hover:text-mist">
                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.6">
                      <path d="M7 17L17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </div>
                <h3 className="display mt-6 text-[1.5rem] leading-snug text-navy transition-colors duration-300 group-hover:text-sage">
                  {s.title}
                </h3>
                <p className="mt-4 flex-1 text-[0.9375rem] leading-relaxed text-navy/60 pretty">{s.short}</p>
                <span className="mt-6 inline-flex items-center gap-2 border-t border-navy/8 pt-5 text-[0.75rem] font-medium tracking-[0.06em] text-sage-deep uppercase">
                  Learn more
                  <span className="transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
                </span>
              </Card>
            </Link>
          ))}
        </div>
      </Shell>
    </section>
  );
}

function HealingLooks() {
  return (
    <section className="bg-paper py-20 md:py-28">
      <Shell>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="display text-[clamp(2rem,4vw,3rem)] leading-[1.08] text-navy balance">
              This is real change.
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <ul className="space-y-5">
              {healing.map((h) => (
                <li key={h} className="flex items-start gap-4 text-[1.0625rem] leading-[1.7] text-navy/70">
                  <span className="mt-[0.55rem] h-2 w-2 shrink-0 rounded-full bg-sage/70" />
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Shell>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="border-y border-navy/10 bg-mist py-20 md:py-28">
      <Shell>
        <p className="text-center"><Eyebrow center>What clients say</Eyebrow></p>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <div key={t.text} className="h-full rounded-[4px] border border-navy/10 bg-paper p-8 md:p-10">
              <svg viewBox="0 0 24 24" className="mb-5 h-6 w-6 text-sage/50" fill="currentColor">
                <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311C9.591 11.692 11 13.166 11 15c0 1.933-1.567 3.5-3.5 3.5-1.196 0-2.306-.603-2.917-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311C19.591 11.692 21 13.166 21 15c0 1.933-1.567 3.5-3.5 3.5-1.196 0-2.306-.603-2.917-1.179z" />
              </svg>
              <p className="text-[1rem] leading-relaxed text-navy/75 italic pretty">&ldquo;{t.text}&rdquo;</p>
              <p className="mt-5 border-t border-navy/10 pt-4 text-[0.7rem] tracking-[0.08em] text-navy/40 uppercase">{t.source}</p>
            </div>
          ))}
        </div>
      </Shell>
    </section>
  );
}

function MeetRebekah() {
  return (
    <section className="bg-paper py-20 md:py-28">
      <Shell>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[1.0625rem] leading-[1.8] text-navy/70 pretty">
            If I&apos;m able to connect well with those who feel a bit out of step with the mainstream, I come by it honestly &mdash; because that&apos;s the space I inhabit as well.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-x-8 gap-y-4">
            <TextLink to="/about" className="text-navy/70 hover:text-navy">
              About Rebekah
            </TextLink>
            <TextLink to="/contact" className="text-navy/70 hover:text-navy">
              Book a free consultation
            </TextLink>
          </div>
        </div>
      </Shell>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <AnnouncementBar />
      <Hero />
      <ItDoesntHaveToBe />
      <WelcomeSection />
      <SpecialtiesSection />
      <HealingLooks />
      <Testimonials />
      <MeetRebekah />
      <CTA />
    </>
  );
}
