"use client";

import { motion } from "framer-motion";
import {
  Search,
  Target,
  Play,
  Layout,
  BarChart2,
  RefreshCw,
  ArrowRight,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeUp, stagger } from "@/lib/animations";

const services = [
  {
    icon: Search,
    title: "Google Ads Management",
    description:
      "Capture high-intent buyers the moment they search. We build and optimise campaigns that turn search traffic into measurable revenue.",
    color: "#2563EB",
  },
  {
    icon: Target,
    title: "Meta Ads",
    description:
      "Scale customer acquisition profitably across Facebook and Instagram. Precision targeting, compelling creative, and conversion-first strategy.",
    color: "#EC4899",
  },
  {
    icon: Play,
    title: "YouTube Advertising",
    description:
      "Build brand awareness and generate demand with video. From skippable ads to remarketing sequences, we make YouTube work for your business.",
    color: "#EF4444",
  },
  {
    icon: Layout,
    title: "Landing Page Optimisation",
    description:
      "More clicks is only half the equation. We design and test landing pages that convert visitors into customers, reducing your cost per lead.",
    color: "#8B5CF6",
  },
  {
    icon: BarChart2,
    title: "Conversion Tracking",
    description:
      "Accurate attribution and data you can trust. We set up robust tracking so every decision is backed by real numbers — not guesswork.",
    color: "#F59E0B",
  },
  {
    icon: RefreshCw,
    title: "Retargeting Campaigns",
    description:
      "Re-engage warm audiences who showed interest but didn't convert. Strategic retargeting sequences that recover lost opportunities profitably.",
    color: "#22C55E",
  },
];

export function Services() {
  return (
    <section id="services" className="bg-surface py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <SectionHeading
            eyebrow="What We Do"
            heading="Full-Funnel PPC Services"
            subheading="Every service we offer is built around one goal: generating measurable returns on your advertising investment."
          />
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-5%" }}
          className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map(({ icon: Icon, title, description, color }) => (
            <motion.div
              key={title}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="bg-white rounded-2xl p-7 border border-[#E2E8F0] shadow-card group cursor-pointer relative overflow-hidden"
            >
              {/* Bottom glow on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl"
                style={{
                  boxShadow: `inset 0 -1px 0 0 ${color}40`,
                }}
              />

              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                style={{ background: `${color}12` }}
              >
                <Icon size={22} style={{ color }} />
              </div>

              <h3 className="font-bold text-navy text-lg mb-3 leading-snug">
                {title}
              </h3>
              <p className="text-muted text-sm leading-relaxed mb-5">
                {description}
              </p>

              <span
                className="inline-flex items-center gap-1.5 text-sm font-semibold transition-colors duration-200"
                style={{ color }}
              >
                Learn More
                <ArrowRight
                  size={14}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
