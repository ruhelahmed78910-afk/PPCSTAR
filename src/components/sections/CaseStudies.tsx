"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, TrendingUp } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeUp, stagger } from "@/lib/animations";

const cases = [
  {
    industry: "Home Services",
    company: "National Plumbing Company",
    headline: "+312%",
    headlineLabel: "Increase in Qualified Leads",
    metrics: [
      { label: "Cost Per Lead", value: "-41%" },
      { label: "ROAS", value: "4.8×" },
      { label: "Monthly Leads", value: "847" },
    ],
    platforms: ["Google Ads", "Retargeting"],
    color: "#2563EB",
    description:
      "Overhauled a poorly structured account, rebuilt campaigns around high-intent keywords, and launched local service ads. Leads tripled in 90 days.",
  },
  {
    industry: "eCommerce",
    company: "Premium Skincare Brand",
    headline: "+520%",
    headlineLabel: "Revenue Growth",
    metrics: [
      { label: "ROAS", value: "5.3×" },
      { label: "Additional Revenue", value: "£350K" },
      { label: "CPA Reduction", value: "-38%" },
    ],
    platforms: ["Meta Ads", "Google Shopping"],
    color: "#EC4899",
    description:
      "Combined Meta prospecting with Google Shopping and dynamic retargeting to scale from £5K to £28K monthly ad spend profitably.",
  },
  {
    industry: "SaaS",
    company: "B2B Project Management Tool",
    headline: "+267%",
    headlineLabel: "Demo Bookings",
    metrics: [
      { label: "ROAS", value: "3.9×" },
      { label: "Pipeline Growth", value: "+184%" },
      { label: "Cost Per Demo", value: "-52%" },
    ],
    platforms: ["Google Ads", "LinkedIn Ads"],
    color: "#8B5CF6",
    description:
      "Built a demand-generation funnel combining bottom-funnel Google search with top-funnel LinkedIn awareness. Pipeline grew fourfold in 6 months.",
  },
];

export function CaseStudies() {
  return (
    <section className="bg-surface py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <SectionHeading
            eyebrow="Case Studies"
            heading="Results That Drive Growth"
            subheading="Real campaigns, real clients, real numbers. No cherry-picking — these are representative results across our client base."
          />
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-5%" }}
          className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          {cases.map(
            ({
              industry,
              company,
              headline,
              headlineLabel,
              metrics,
              platforms,
              color,
              description,
            }) => (
              <motion.div
                key={company}
                variants={fadeUp}
                className="bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden shadow-card group"
                whileHover={{ y: -5, boxShadow: "0 20px 40px -8px rgba(15,23,42,0.12)" }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                {/* Top border accent */}
                <div className="h-1" style={{ background: color }} />

                <div className="p-7">
                  {/* Industry tag */}
                  <div className="flex items-center justify-between mb-5">
                    <span
                      className="text-xs font-semibold px-2.5 py-1 rounded-full"
                      style={{ background: `${color}14`, color }}
                    >
                      {industry}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {platforms.map((p) => (
                        <span
                          key={p}
                          className="text-[10px] font-medium text-muted border border-[#E2E8F0] rounded-full px-2 py-0.5"
                        >
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Headline metric */}
                  <p
                    className="text-5xl font-extrabold leading-none mb-1"
                    style={{ color }}
                  >
                    {headline}
                  </p>
                  <p className="text-sm font-semibold text-navy mb-4">
                    {headlineLabel}
                  </p>
                  <p className="text-xs text-muted leading-relaxed mb-6">
                    {description}
                  </p>

                  {/* KPI chips */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {metrics.map(({ label, value }) => (
                      <div
                        key={label}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface border border-[#E2E8F0]"
                      >
                        <TrendingUp size={11} className="text-success" />
                        <span className="text-xs font-bold text-navy">{value}</span>
                        <span className="text-[10px] text-muted">{label}</span>
                      </div>
                    ))}
                  </div>

                  {/* Read more */}
                  <button
                    className="inline-flex items-center gap-1 text-sm font-semibold transition-colors"
                    style={{ color }}
                  >
                    Read case study
                    <ArrowUpRight
                      size={14}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </button>
                </div>
              </motion.div>
            )
          )}
        </motion.div>
      </div>
    </section>
  );
}
