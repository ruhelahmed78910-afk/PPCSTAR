import { Mail, Phone } from "lucide-react";

const services = [
  "Google Ads Management",
  "Meta Ads",
  "YouTube Advertising",
  "Landing Page Optimisation",
  "Conversion Tracking",
  "Retargeting Campaigns",
];

const company = [
  { label: "About", href: "#" },
  { label: "Process", href: "#process" },
  { label: "Results", href: "#results" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

const socials = [
  {
    label: "LinkedIn",
    href: "#",
    svg: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: "X / Twitter",
    href: "#",
    svg: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "#",
    svg: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "#",
    svg: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
      </svg>
    ),
  },
];

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M8 1L10.09 5.26L14.8 6L11.4 9.28L12.18 14L8 11.77L3.82 14L4.6 9.28L1.2 6L5.91 5.26L8 1Z"
                    fill="white"
                  />
                </svg>
              </div>
              <span className="font-extrabold text-lg tracking-tight">
                PPC <span className="text-blue-light">STAR</span>
              </span>
            </div>
            <p className="text-muted-light text-sm leading-relaxed mb-6 max-w-xs">
              We help ambitious businesses generate qualified leads and profitable
              growth through data-driven paid advertising.
            </p>
            <div className="flex flex-col gap-2.5">
              <a
                href="mailto:hello@ppcstar.co.uk"
                className="flex items-center gap-2 text-sm text-muted-light hover:text-white transition-colors"
              >
                <Mail size={14} />
                hello@ppcstar.co.uk
              </a>
              <a
                href="tel:+441234567890"
                className="flex items-center gap-2 text-sm text-muted-light hover:text-white transition-colors"
              >
                <Phone size={14} />
                +44 (0) 123 456 7890
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-widest text-muted-light mb-5">
              Services
            </h4>
            <ul className="flex flex-col gap-3">
              {services.map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    className="text-sm text-muted-light hover:text-white transition-colors"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-widest text-muted-light mb-5">
              Company
            </h4>
            <ul className="flex flex-col gap-3">
              {company.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    className="text-sm text-muted-light hover:text-white transition-colors"
                  >
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA block */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-widest text-muted-light mb-5">
              Ready to Grow?
            </h4>
            <p className="text-sm text-muted-light leading-relaxed mb-5">
              Book a free strategy call and discover where your biggest growth
              opportunities are hiding.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl gradient-bg text-white text-sm font-semibold shadow-blue-sm hover:opacity-90 transition-opacity"
            >
              Book Strategy Call
            </a>

            {/* Socials */}
            <div className="flex items-center gap-3 mt-8">
              {socials.map(({ svg, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-navy-light flex items-center justify-center text-muted-light hover:text-white hover:bg-navy-muted transition-colors"
                >
                  {svg}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-navy-light py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-light">
            © {new Date().getFullYear()} PPC STAR. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-xs text-muted-light hover:text-white transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-xs text-muted-light hover:text-white transition-colors"
            >
              Terms of Service
            </a>
            <a
              href="#"
              className="text-xs text-muted-light hover:text-white transition-colors"
            >
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
