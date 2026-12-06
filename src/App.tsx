import { useEffect, useState } from "react";
import { RouterProvider, useRouter } from "./lib/router";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import { Button, Eyebrow, Shell, WidgetButton } from "./components/ui";
import { cn } from "./utils/cn";
import Home from "./pages/Home";
import About from "./pages/About";
import Specialties from "./pages/Specialties";
import Specialty from "./pages/Specialty";
import FAQ from "./pages/FAQ";
import Contact from "./pages/Contact";
import Privacy from "./pages/Privacy";
import Admin from "./pages/Admin";

const titles: Record<string, string> = {
  "/": "Paper Crane Wellness \u2014 Trauma Therapy in South Carolina",
  "/about": "About Rebekah Tozer, LISW-CP \u2014 Paper Crane Wellness",
  "/specialties": "Specialties \u2014 Paper Crane Wellness",
  "/trauma": "Trauma, PTSD & EMDR Therapy \u2014 Paper Crane Wellness",
  "/neurodivergent": "Neurodivergent Affirming Therapy \u2014 Paper Crane Wellness",
  "/individual": "Individual Therapy for Adults \u2014 Paper Crane Wellness",
  "/faq": "FAQ \u2014 Paper Crane Wellness",
  "/contact": "Contact & Booking \u2014 Paper Crane Wellness",
  "/privacy": "Privacy \u2014 Paper Crane Wellness",
  "/admin": "Content Admin \u2014 Paper Crane Wellness",
};

const descriptions: Record<string, string> = {
  "/": "Paper Crane Wellness \u2014 Trauma therapy in South Carolina with Rebekah P. Tozer, LISW-CP. EMDR, Prolonged Exposure, Neurodivergent Affirming Therapy, and Individual Therapy for Adults. Virtual across SC; in-person in Mount Pleasant.",
  "/about": "Meet Rebekah P. Tozer, LISW-CP \u2014 licensed clinical social worker providing trauma therapy, EMDR, and neurodivergent affirming care in South Carolina.",
  "/specialties": "Therapy specialties at Paper Crane Wellness: trauma, PTSD, EMDR & Prolonged Exposure; neurodivergent affirming care; and individual therapy for adults.",
  "/trauma": "Trauma, PTSD & EMDR therapy in South Carolina. EMDR, Prolonged Exposure Therapy, and Trauma-Informed Yoga to help you reclaim your life, step by step.",
  "/neurodivergent": "Neurodivergent affirming therapy for adults in South Carolina. Embrace your quirks \u2014 practical, affirming support for ADHD, autism, and everything in between.",
  "/individual": "Individual therapy for adults in South Carolina. One-on-one support for trauma, anxiety, depression, and life's challenges \u2014 virtual or in-person in Mount Pleasant.",
  "/faq": "FAQs about therapy at Paper Crane Wellness: EMDR, insurance (Cigna, Aetna, Tricare, BCBS, and UHC), treatment length, where to find the office, and more.",
  "/contact": "Contact Paper Crane Wellness to book a free 15-minute consultation. Virtual therapy anywhere in South Carolina; in-person in Mount Pleasant.",
  "/privacy": "How Paper Crane Wellness protects your privacy: no trackers, no ad pixels, no analytics — the booking widget loads only when you click it.",
};

function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center bg-paper pt-28 pb-20 md:pt-44 md:pb-28">
      <Shell>
        <Eyebrow>Error 404</Eyebrow>
        <h1 className="display mt-6 text-[clamp(2.6rem,8vw,5.5rem)] text-navy">
          Page not <span className="italic text-sage-deep">found.</span>
        </h1>
        <p className="mt-7 max-w-md text-[1.0625rem] leading-relaxed text-navy/65">
          The page you&apos;re looking for doesn&apos;t exist. Head back home or book a consultation.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button to="/">Back to home</Button>
          <WidgetButton variant="ghost">
            Book a consultation
          </WidgetButton>
        </div>
      </Shell>
    </section>
  );
}

function Routes({ path }: { path: string }) {
  switch (path) {
    case "/":
      return <Home />;
    case "/about":
      return <About />;
    case "/specialties":
      return <Specialties />;
    case "/trauma":
    case "/neurodivergent":
    case "/individual":
      return <Specialty slug={path} key={path} />;
    case "/faq":
      return <FAQ />;
    case "/contact":
      return <Contact />;
    case "/privacy":
      return <Privacy />;
    case "/admin":
      return <Admin />;
    default:
      return <NotFound />;
  }
}

export default function App() {
  return (
    <RouterProvider>
      <Chrome />
    </RouterProvider>
  );
}

/**
 * Shell around the routed page. On navigation the outgoing page gets a brief
 * fade-out before the new one mounts, so route changes don't pop to blank.
 */
function Chrome() {
  const { path } = useRouter();
  const [shown, setShown] = useState(path);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    document.title = titles[path] ?? "Paper Crane Wellness";
    const meta = document.querySelector('meta[name="description"]');
    if (meta && descriptions[path]) meta.setAttribute("content", descriptions[path]);
  }, [path]);

  useEffect(() => {
    if (path === shown) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // No fade at all — swap immediately instead of blanking for 180ms.
      setShown(path);
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }
    setExiting(true);
    const t = window.setTimeout(() => {
      setShown(path);
      setExiting(false);
      window.scrollTo({ top: 0, behavior: "auto" });
    }, 180);
    return () => window.clearTimeout(t);
  }, [path, shown]);

  return (
    <div className="min-h-screen bg-paper">
      <Nav />
      <main id="main" className={cn("transition-opacity duration-200", exiting && "opacity-0")}>
        <Routes path={shown} />
      </main>
      <Footer />
    </div>
  );
}
