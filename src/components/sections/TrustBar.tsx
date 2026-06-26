"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";

const partners = [
  {
    name: "Google Partner",
    logo: (
      <svg viewBox="0 0 120 40" className="h-7 w-auto fill-current">
        <text x="0" y="30" fontSize="22" fontWeight="700" fontFamily="Inter, sans-serif">
          Google
        </text>
        <rect x="84" y="18" width="36" height="16" rx="8" fill="currentColor" opacity=".8" />
        <text x="102" y="30" fontSize="10" fontWeight="600" textAnchor="middle" fill="white">
          Partner
        </text>
      </svg>
    ),
  },
  {
    name: "Meta Business Partner",
    logo: (
      <svg viewBox="0 0 110 40" className="h-7 w-auto fill-current">
        <text x="0" y="29" fontSize="22" fontWeight="700" fontFamily="Inter, sans-serif">
          Meta
        </text>
        <text x="52" y="29" fontSize="13" fontWeight="500" fontFamily="Inter, sans-serif" opacity=".7">
          Partner
        </text>
      </svg>
    ),
  },
  {
    name: "HubSpot",
    logo: (
      <svg viewBox="0 0 100 40" className="h-7 w-auto fill-current">
        <text x="0" y="29" fontSize="21" fontWeight="700" fontFamily="Inter, sans-serif">
          HubSpot
        </text>
      </svg>
    ),
  },
  {
    name: "Shopify",
    logo: (
      <svg viewBox="0 0 90 40" className="h-7 w-auto fill-current">
        <text x="0" y="29" fontSize="21" fontWeight="700" fontFamily="Inter, sans-serif">
          Shopify
        </text>
      </svg>
    ),
  },
  {
    name: "Clutch",
    logo: (
      <svg viewBox="0 0 80 40" className="h-7 w-auto fill-current">
        <text x="0" y="29" fontSize="21" fontWeight="700" fontFamily="Inter, sans-serif">
          Clutch
        </text>
        <circle cx="68" cy="18" r="5" fill="currentColor" opacity=".5" />
      </svg>
    ),
  },
  {
    name: "Trustpilot",
    logo: (
      <svg viewBox="0 0 110 40" className="h-7 w-auto fill-current">
        <text x="0" y="29" fontSize="21" fontWeight="700" fontFamily="Inter, sans-serif">
          Trustpilot
        </text>
      </svg>
    ),
  },
];

const repeated = [...partners, ...partners];

export function TrustBar() {
  return (
    <section className="bg-surface border-y border-[#E2E8F0] py-14 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center text-xs font-semibold uppercase tracking-widest text-muted mb-10"
        >
          Trusted By Growing Businesses &amp; Recognised By Industry Leaders
        </motion.p>
      </div>

      {/* Marquee */}
      <div className="relative">
        <div className="flex gap-12 lg:gap-16 w-max animate-marquee">
          {repeated.map((p, i) => (
            <div
              key={`${p.name}-${i}`}
              className="flex items-center justify-center opacity-30 hover:opacity-60 transition-opacity duration-300 text-navy select-none"
              style={{ minWidth: 100 }}
            >
              {p.logo}
            </div>
          ))}
        </div>
        {/* Fade edges */}
        <div
          aria-hidden
          className="absolute left-0 top-0 bottom-0 w-24 pointer-events-none"
          style={{
            background:
              "linear-gradient(to right, #F8FAFC 0%, transparent 100%)",
          }}
        />
        <div
          aria-hidden
          className="absolute right-0 top-0 bottom-0 w-24 pointer-events-none"
          style={{
            background:
              "linear-gradient(to left, #F8FAFC 0%, transparent 100%)",
          }}
        />
      </div>
    </section>
  );
}
