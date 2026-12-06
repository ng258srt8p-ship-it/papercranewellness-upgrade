import { Link } from "../lib/router";
import { nav, site } from "../data/site";
import { Eyebrow, Shell } from "./ui";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-navy/10 bg-mist text-navy">
      <Shell className="relative pt-20 pb-10 md:pt-24">
        <div className="grid gap-10 sm:grid-cols-3">
          <div>
            <Eyebrow tone="muted">Practice</Eyebrow>
            <ul className="mt-5 space-y-3">
              {/* Footer labels may differ from the header nav (client: "Clinical Focus"). */}
              {[{ label: "Home", to: "/" }, ...nav].map((n) => {
                const label = n.to === "/specialties" ? "Clinical Focus" : n.label;
                return (
                  <li key={n.to + label}>
                    <Link to={n.to} className="link-underline inline-block py-1.5 text-[0.875rem] text-navy/70 hover:text-navy">
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
          <div>
            <Eyebrow tone="muted">Services</Eyebrow>
            <ul className="mt-5 space-y-3">
              <li>
                <Link to="/individual" className="link-underline inline-block py-1.5 text-[0.875rem] text-navy/70 hover:text-navy">
                  Individual Therapy for Adults
                </Link>
              </li>
              <li>
                <Link to="/contact" className="link-underline inline-block py-1.5 text-[0.875rem] text-navy/70 hover:text-navy">
                  Clinical Supervision for Social Workers
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <Eyebrow tone="muted">Reach</Eyebrow>
            <ul className="mt-5 space-y-4 text-[0.875rem] text-navy/70">
              <li>
                <a href={`mailto:${site.email}`} className="link-underline inline-block max-w-full break-all py-1.5 hover:text-navy">
                  {site.email}
                </a>
              </li>
              <li className="leading-relaxed text-navy/55">{site.address}</li>
              <li className="leading-relaxed text-navy/55">Phone: 843-256-2016</li>
              <li className="leading-relaxed text-navy/55">Fax: 843-792-1772</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-navy/10 pt-8 text-center">
          <p className="text-[0.75rem] leading-relaxed text-navy/55">
            You have the right to receive a Good Faith Estimate of what your services may cost.
          </p>
          <ul className="mt-3 flex flex-wrap justify-center gap-x-6 gap-y-1 text-[0.75rem] text-navy/55">
            {[
              { label: "Privacy Policy", href: "https://app.getterms.io/view/bhq6o/privacy/en-us" },
              { label: "Cookies Policy", href: "https://app.getterms.io/view/bhq6o/cookie/en-us" },
              { label: "Acceptable Use Policy", href: "https://www.papercranewellness.com" },
              { label: "No Surprises Act", href: "https://www.papercranewellness.com" },
            ].map((l) => (
              <li key={l.label}>
                <a href={l.href} target="_blank" rel="noopener noreferrer" className="link-underline inline-block py-1 hover:text-navy">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-8">
            <img src="/badges/safe-space-alliance.png" alt="Safe Space Alliance" className="h-16 w-auto" />
            <a href="https://www.psychologytoday.com/profile/956010" target="_blank" rel="noopener noreferrer">
              <img src="/badges/psychology-today-verified.svg" alt="Verified by Psychology Today" className="h-9 w-auto" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-navy/10 pt-7 text-[0.75rem] text-navy/40 md:flex-row md:items-center md:justify-between">
          <p>&copy; {new Date().getFullYear()} {site.name} LLC. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="link-underline inline-block py-1.5 hover:text-navy">Privacy</Link>
            <a href={site.url} className="link-underline inline-block py-1.5 hover:text-navy">{site.url.replace("https://", "")}</a>
          </div>
        </div>
      </Shell>
    </footer>
  );
}
