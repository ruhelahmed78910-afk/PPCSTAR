"use client";

import { motion } from "framer-motion";
import { Search, Lightbulb, Rocket, TrendingUp } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeUp, stagger } from "@/lib/animations";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Audit",
    description:
      "We deep-dive into your existing accounts, competitors, and market. No assumptions — only data-backed insights.",
    detail: "Account audit · Competitor analysis · Keyword research · Conversion review",
  },
  {
    number: "02",
    icon: Lightbulb,
    title: "Strategy",
    description:
      "We build a custom growth strategy aligned to your goals, budget, and audience — with clear targets from day one.",
    detail: "Campaign structure · Budget allocation · Creative brief · KPI framework",
  },
  {
    number: "03",
    icon: Rocket,
    title: "Launch",
    description:
      "Campaigns go live with precision tracking in place. We monitor performance hourly in the first two weeks.",
    detail: "Campaign build · Tracking setup · Landing page CRO · Initial optimisation",
  },
  {
    number: "04",
    icon: TrendingUp,
    title: "Scale",
    description:
      "Once we identify what works, we scale it. Profitable campaigns get more budget. Underperformers get fixed or cut.",
    detail: "Performance scaling · A/B testing · Reporting · Ongoing optimisation",
  },
];

export function Process() {
  return (
    <section id="process" className="bg-white py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <SectionHeading
            eyebrow="How We Work"
            heading="How We Scale Campaigns"
            subheading="A proven four-step framework that takes businesses from inconsistent ad performance to predictable, scalable growth."
          />
        </motion.div>

        {/* Steps */}
        <div className="relative mt-20">
          {/* Connecting line — desktop */}
          <div
            aria-hidden
            className="hidden lg:block absolute top-14 left-[12.5%] right-[12.5%] h-px"
            style={{
              background:
                "linear-gradient(to right, transparent, #E2E8F0 10%, #E2E8F0 90%, transparent)",
            }}
          >
            <motion.div
              className="absolute inset-0 h-full"
              style={{
                background: "linear-gradient(to right, #2563EB, #3B82F6)",
                transformOrigin: "left",
              }}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-5%" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-6"
          >
            {steps.map(({ number, icon: Icon, title, description, detail }, index) => (
              <motion.div
                key={title}
                variants={fadeUp}
                className="relative flex flex-col items-center text-center"
              >
                {/* Circle badge */}
                <div className="relative mb-6">
                  <motion.div
                    className="w-28 h-28 rounded-full border-2 border-[#E2E8F0] bg-white flex flex-col items-center justify-center gap-1 shadow-card"
                    whileInView={{
                      borderColor: ["#E2E8F0", "#2563EB", "#E2E8F0"],
                      transition: { duration: 0.8, delay: index * 0.25 },
                    }}
                    viewport={{ once: true }}
                  >
                    <Icon size={22} className="text-blue" />
                    <span className="text-xs font-bold text-blue">{number}</span>
                  </motion.div>
                </div>

                <h3 className="text-xl font-bold text-navy mb-3">{title}</h3>
                <p className="text-sm text-muted leading-relaxed mb-4">{description}</p>

                {/* Detail pills */}
                <div className="flex flex-wrap justify-center gap-1.5">
                  {detail.split(" · ").map((d) => (
                    <span
                      key={d}
                      className="text-[10px] font-medium text-muted bg-surface border border-[#E2E8F0] rounded-full px-2.5 py-1"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* CTA at bottom */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-muted text-sm mb-4">
            Ready to start your growth journey?
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl gradient-bg text-white text-sm font-semibold shadow-blue-sm hover:opacity-90 transition-opacity"
          >
            Book a Free Strategy Call
          </a>
        </motion.div>
      </div>
    </section>
  );
}
