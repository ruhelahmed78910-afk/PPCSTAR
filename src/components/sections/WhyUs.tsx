"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeUp, stagger } from "@/lib/animations";

const features = [
  {
    number: "01",
    title: "Data-Driven Strategy",
    description:
      "Every campaign decision is backed by real data. We analyse search trends, competitor activity, and conversion patterns to build strategies that perform — not guess.",
    illustration: (
      <svg width="80" height="80" viewBox="0 0 80 80" fill="none" className="text-blue opacity-20">
        <rect x="8" y="50" width="12" height="22" rx="3" fill="currentColor" />
        <rect x="26" y="38" width="12" height="34" rx="3" fill="currentColor" />
        <rect x="44" y="28" width="12" height="44" rx="3" fill="currentColor" />
        <rect x="62" y="14" width="12" height="58" rx="3" fill="currentColor" />
        <path d="M14 45L32 33L50 23L68 9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="14" cy="45" r="3.5" fill="currentColor" />
        <circle cx="32" cy="33" r="3.5" fill="currentColor" />
        <circle cx="50" cy="23" r="3.5" fill="currentColor" />
        <circle cx="68" cy="9" r="3.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Full Funnel Growth",
    description:
      "We don't just run ads — we optimise the entire funnel. From the first click to conversion, every touchpoint is designed to move customers closer to a purchase decision.",
    illustration: (
      <svg width="80" height="80" viewBox="0 0 80 80" fill="none" className="text-blue opacity-20">
        <path d="M10 16H70L55 40H25L10 16Z" fill="currentColor" />
        <path d="M25 40H55L48 58H32L25 40Z" fill="currentColor" opacity=".7" />
        <path d="M32 58H48L44 72H36L32 58Z" fill="currentColor" opacity=".4" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Transparent Reporting",
    description:
      "No smoke and mirrors. You get clear, honest reporting on what's working and what's not — with real metrics tied directly to your business goals, delivered on a regular schedule.",
    illustration: (
      <svg width="80" height="80" viewBox="0 0 80 80" fill="none" className="text-blue opacity-20">
        <rect x="8" y="8" width="64" height="64" rx="10" stroke="currentColor" strokeWidth="2.5" />
        <path d="M20 40H60" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M20 52H44" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M20 28H60" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="60" cy="52" r="8" fill="currentColor" />
        <path d="M57 52L59 54L63 50" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export function WhyUs() {
  return (
    <section className="bg-white py-24 lg:py-32 border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <SectionHeading
            eyebrow="Why PPC STAR"
            heading="The Agency That Takes<br/>Performance Seriously"
            subheading="We operate like an extension of your team — with the expertise of a specialist agency and the accountability of an in-house partner."
          />
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-5%" }}
          className="mt-20 grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-0 lg:divide-x lg:divide-[#E2E8F0]"
        >
          {features.map(({ number, title, description, illustration }) => (
            <motion.div
              key={title}
              variants={fadeUp}
              className="lg:px-12 first:lg:pl-0 last:lg:pr-0 flex flex-col"
            >
              <div className="flex items-start gap-4 mb-6">
                <span
                  className="text-5xl font-extrabold leading-none"
                  style={{
                    background: "linear-gradient(135deg, #2563EB, #3B82F6)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  {number}
                </span>
                {illustration}
              </div>
              <h3 className="font-bold text-navy text-xl mb-4">{title}</h3>
              <p className="text-muted text-sm leading-relaxed">{description}</p>

              {/* Bullet points */}
              <ul className="mt-6 flex flex-col gap-2.5">
                {[
                  number === "01"
                    ? ["Weekly performance reviews", "Competitor intelligence", "A/B test cadence"]
                    : number === "02"
                    ? ["Ad + landing page alignment", "Conversion rate focus", "Revenue attribution"]
                    : ["Monthly performance reports", "Real-time dashboard access", "Dedicated Slack channel"],
                ]
                  .flat()
                  .map((item) => (
                    <li key={item} className="flex items-center gap-2 text-xs text-muted">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue flex-shrink-0" />
                      {item}
                    </li>
                  ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
