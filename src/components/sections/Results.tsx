"use client";

import { motion } from "framer-motion";
import { TrendingUp, Users, DollarSign, Award } from "lucide-react";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeUp, stagger } from "@/lib/animations";

const kpis = [
  {
    value: "450%",
    label: "Average ROAS",
    description: "Return on ad spend across all campaigns",
    icon: TrendingUp,
    color: "#3B82F6",
  },
  {
    value: "38%",
    label: "Lower CPA",
    description: "Average reduction in cost per acquisition",
    icon: Award,
    color: "#22C55E",
  },
  {
    value: "1200+",
    label: "Monthly Leads",
    description: "Qualified leads generated for our clients",
    icon: Users,
    color: "#F59E0B",
  },
  {
    value: "£2.5M+",
    label: "Revenue Influenced",
    description: "Total client revenue generated through PPC",
    icon: DollarSign,
    color: "#A78BFA",
  },
];

export function Results() {
  return (
    <section id="results" className="bg-navy py-24 lg:py-32 relative overflow-hidden">
      {/* Background glow */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(37,99,235,0.12) 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue/30 to-transparent"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <SectionHeading
            eyebrow="The Numbers"
            heading="Results That Drive Growth"
            subheading="Real metrics. Real clients. Real revenue."
            light
          />
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-10%" }}
          className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {kpis.map(({ value, label, description, icon: Icon, color }) => (
            <motion.div
              key={label}
              variants={fadeUp}
              className="glass-dark rounded-2xl p-7 relative overflow-hidden group"
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
            >
              {/* Top accent */}
              <div
                className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl opacity-60 group-hover:opacity-100 transition-opacity"
                style={{ background: color }}
              />

              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                style={{ background: `${color}18` }}
              >
                <Icon size={20} style={{ color }} />
              </div>

              <p className="text-4xl lg:text-5xl font-extrabold text-white leading-none mb-2">
                <AnimatedCounter value={value} />
              </p>
              <p className="text-base font-semibold text-white mb-1.5">{label}</p>
              <p className="text-sm text-muted-light leading-relaxed">{description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
