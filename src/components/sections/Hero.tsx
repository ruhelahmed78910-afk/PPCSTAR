"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  TrendingUp,
  Target,
  Zap,
  BarChart3,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { GradientText } from "@/components/ui/GradientText";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { fadeUp, stagger } from "@/lib/animations";

const stats = [
  { value: "2.5M+", prefix: "£", label: "Revenue Generated", suffix: "" },
  { value: "450%", label: "Average ROAS" },
  { value: "5000+", label: "Leads Generated" },
  { value: "95%", label: "Client Retention" },
];

/* Mini bar-chart data for the dashboard mockup */
const chartBars = [40, 65, 48, 80, 72, 90, 78, 95, 88, 100];

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-white pt-20">
      {/* Background decoration */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(37,99,235,0.07) 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="absolute top-0 right-0 w-[600px] h-[600px] pointer-events-none opacity-30"
        style={{
          background:
            "radial-gradient(circle at 80% 20%, rgba(59,130,246,0.12) 0%, transparent 60%)",
        }}
      />
      {/* Grid lines */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(#0F172A 1px, transparent 1px), linear-gradient(90deg, #0F172A 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: copy */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-start"
          >
            {/* Eyebrow badge */}
            <motion.div variants={fadeUp}>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-pale border border-blue/20 text-blue text-xs font-semibold mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-blue animate-pulse-live" />
                Google Partner Agency
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={fadeUp}
              className="font-extrabold text-navy leading-tight tracking-tight"
              style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)" }}
            >
              Turn Ad Spend Into{" "}
              <GradientText>Predictable Revenue</GradientText>
            </motion.h1>

            {/* Sub-headline */}
            <motion.p
              variants={fadeUp}
              className="mt-6 text-lg text-muted leading-relaxed max-w-xl"
            >
              PPC STAR helps ambitious businesses generate qualified leads and
              profitable growth through Google Ads, Meta Ads, and
              conversion-focused landing pages.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={fadeUp}
              className="flex flex-wrap items-center gap-3 mt-8"
            >
              <Button
                variant="primary"
                size="lg"
                onClick={() =>
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Book Free Strategy Call
                <ArrowRight size={16} />
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={() =>
                  document
                    .getElementById("results")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                View Results
                <ChevronRight size={16} />
              </Button>
            </motion.div>

            {/* Trust proof */}
            <motion.div
              variants={fadeUp}
              className="flex flex-wrap items-center gap-5 mt-10 pt-8 border-t border-[#E2E8F0]"
            >
              {[
                "No long-term contracts",
                "Results within 30 days",
                "Dedicated account manager",
              ].map((item) => (
                <span
                  key={item}
                  className="flex items-center gap-1.5 text-xs font-medium text-muted"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    className="text-success"
                  >
                    <circle cx="7" cy="7" r="7" fill="currentColor" opacity=".15" />
                    <path
                      d="M4.5 7L6.5 9L9.5 5.5"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {item}
                </span>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: floating dashboard */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex items-center justify-center lg:justify-end"
          >
            {/* Main dashboard card */}
            <div className="relative w-full max-w-md">
              <div
                className="relative rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-premium"
                style={{ boxShadow: "0 30px 60px -10px rgba(15,23,42,0.15)" }}
              >
                {/* Dashboard header */}
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <p className="text-xs text-muted font-medium">
                      Campaign Performance
                    </p>
                    <p className="text-lg font-bold text-navy mt-0.5">
                      £12,340{" "}
                      <span className="text-xs font-medium text-success">
                        +31.2%
                      </span>
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-success-pale border border-success/20 text-success text-xs font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse-live" />
                    Live
                  </div>
                </div>

                {/* Bar chart */}
                <div className="flex items-end gap-1.5 h-24 mb-5">
                  {chartBars.map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      transition={{
                        duration: 0.5,
                        delay: 0.4 + i * 0.06,
                        ease: "easeOut",
                      }}
                      style={{
                        height: `${h}%`,
                        transformOrigin: "bottom",
                        background:
                          i === chartBars.length - 1
                            ? "linear-gradient(180deg,#2563EB,#3B82F6)"
                            : i >= chartBars.length - 3
                            ? "rgba(37,99,235,0.35)"
                            : "rgba(37,99,235,0.15)",
                      }}
                      className="flex-1 rounded-t-sm"
                    />
                  ))}
                </div>

                {/* Metrics row */}
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: "ROAS", value: "4.8x", icon: TrendingUp, up: true },
                    { label: "Conv. Rate", value: "4.2%", icon: Target, up: true },
                    { label: "Avg. CPC", value: "£1.84", icon: Zap, up: false },
                  ].map(({ label, value, icon: Icon, up }) => (
                    <div
                      key={label}
                      className="rounded-xl bg-surface p-2.5 flex flex-col gap-1"
                    >
                      <div className="flex items-center justify-between">
                        <Icon size={12} className="text-blue" />
                        <span
                          className={`text-[10px] font-semibold ${
                            up ? "text-success" : "text-muted"
                          }`}
                        >
                          {up ? "↑" : "↓"}
                        </span>
                      </div>
                      <p className="text-sm font-bold text-navy leading-none">
                        {value}
                      </p>
                      <p className="text-[10px] text-muted">{label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating card: Revenue */}
              <div className="absolute -top-8 -left-10 animate-float-a hidden sm:block">
                <div className="glass rounded-2xl px-4 py-3 shadow-card-lg border border-[#E2E8F0]">
                  <p className="text-[10px] text-muted font-medium mb-0.5">
                    Monthly Revenue
                  </p>
                  <div className="flex items-center gap-1.5">
                    <BarChart3 size={14} className="text-blue" />
                    <p className="font-bold text-navy text-sm">£48,200</p>
                    <span className="text-[10px] text-success font-semibold">
                      +184%
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating card: ROAS */}
              <div className="absolute -top-4 -right-8 animate-float-b hidden sm:block">
                <div className="glass rounded-2xl px-4 py-3 shadow-card-lg border border-[#E2E8F0]">
                  <p className="text-[10px] text-muted font-medium mb-0.5">
                    Avg. ROAS
                  </p>
                  <p className="font-extrabold text-navy text-lg leading-none">
                    4.8<span className="text-blue text-sm">×</span>
                  </p>
                </div>
              </div>

              {/* Floating card: CPL */}
              <div className="absolute -bottom-6 -left-8 animate-float-c hidden sm:block">
                <div className="glass rounded-2xl px-4 py-3 shadow-card-lg border border-[#E2E8F0]">
                  <p className="text-[10px] text-muted font-medium mb-0.5">
                    Cost Per Lead
                  </p>
                  <div className="flex items-center gap-1.5">
                    <p className="font-bold text-navy text-sm">£18.40</p>
                    <span className="text-[10px] text-success font-semibold">
                      -38%
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating chip: Leads */}
              <div className="absolute -bottom-4 -right-6 animate-float-a hidden sm:block">
                <div className="glass rounded-2xl px-4 py-3 shadow-card-lg border border-[#E2E8F0]">
                  <p className="text-[10px] text-muted font-medium mb-0.5">
                    Leads / Month
                  </p>
                  <p className="font-bold text-navy text-sm">1,247</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-[#E2E8F0]"
        >
          {[
            { value: "£2.5M+", label: "Revenue Generated" },
            { value: "450%", label: "Average ROAS" },
            { value: "5000+", label: "Leads Generated" },
            { value: "95%", label: "Client Retention" },
          ].map(({ value, label }) => (
            <div
              key={label}
              className="flex flex-col items-center text-center px-4 py-4"
            >
              <p className="text-3xl lg:text-4xl font-extrabold text-navy leading-none">
                <AnimatedCounter value={value} />
              </p>
              <p className="text-sm text-muted mt-2 font-medium">{label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
