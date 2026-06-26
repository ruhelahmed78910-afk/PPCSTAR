"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeUp } from "@/lib/animations";

const testimonials = [
  {
    name: "James Whitfield",
    title: "Managing Director",
    company: "Whitfield Plumbing & Heating",
    initials: "JW",
    color: "#2563EB",
    quote:
      "We'd wasted over £18,000 on Google Ads before working with PPC STAR. Within 90 days they tripled our lead volume and cut our cost per lead by 41%. The difference is their level of strategic thinking — they actually understand our business.",
    metric: "3× leads in 90 days",
  },
  {
    name: "Sophie Chen",
    title: "Founder & CEO",
    company: "AURA Skincare",
    initials: "SC",
    color: "#EC4899",
    quote:
      "PPC STAR helped us go from a struggling £5K/month Meta spend to a profitable £28K/month scale. They rebuilt our entire funnel — ads, landing pages, and tracking — and the results speak for themselves. We generated £350K in additional revenue last year alone.",
    metric: "5.3× ROAS at scale",
  },
  {
    name: "David Okafor",
    title: "VP of Marketing",
    company: "Luminary SaaS",
    initials: "DO",
    color: "#8B5CF6",
    quote:
      "Finding a PPC agency that understands B2B SaaS is rare. PPC STAR not only understood our sales cycle but built a full-funnel strategy that increased demo bookings by 267% and grew our qualified pipeline fourfold. The reporting is outstanding.",
    metric: "+267% demo bookings",
  },
  {
    name: "Rachel Thompson",
    title: "eCommerce Director",
    company: "Thompson Home Goods",
    initials: "RT",
    color: "#F59E0B",
    quote:
      "We switched to PPC STAR after being disappointed with two previous agencies. The difference in communication and results is night and day. They're genuinely invested in our success, and our Google Shopping ROAS went from 2.1× to 4.9× in four months.",
    metric: "2.1× → 4.9× ROAS",
  },
  {
    name: "Marcus Ellis",
    title: "Founder",
    company: "ElectraFit UK",
    initials: "ME",
    color: "#22C55E",
    quote:
      "I was sceptical about running YouTube ads, but PPC STAR convinced me with data. They built out a full awareness-to-conversion funnel and we saw a 184% increase in brand search and a 2.8× improvement in overall ROAS across all channels.",
    metric: "+184% brand search volume",
  },
];

export function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const total = testimonials.length;

  const go = useCallback(
    (dir: number) => {
      setDirection(dir);
      setCurrent((prev) => (prev + dir + total) % total);
    },
    [total]
  );

  useEffect(() => {
    const id = setInterval(() => go(1), 6000);
    return () => clearInterval(id);
  }, [go]);

  const t = testimonials[current];

  return (
    <section
      id="testimonials"
      className="bg-surface py-24 lg:py-32 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <SectionHeading
            eyebrow="Testimonials"
            heading="What Our Clients Say"
            subheading="Don't take our word for it — hear from the business owners and marketing leaders we work with every day."
          />
        </motion.div>

        <div className="mt-16 relative">
          {/* Large quote mark */}
          <div
            aria-hidden
            className="absolute -top-6 left-1/2 -translate-x-1/2 text-[160px] leading-none font-serif text-blue/6 select-none pointer-events-none"
          >
            &ldquo;
          </div>

          {/* Slide */}
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              initial={{ opacity: 0, x: direction * 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -40 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-3xl mx-auto text-center"
            >
              {/* Stars */}
              <div className="flex items-center justify-center gap-1 mb-6">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="text-[#F59E0B]"
                    fill="currentColor"
                  />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-lg lg:text-xl text-navy leading-relaxed font-medium mb-8">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              {/* Result pill */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#E2E8F0] bg-white shadow-card mb-8">
                <span
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ background: t.color }}
                />
                <span className="text-xs font-bold text-navy">{t.metric}</span>
              </div>

              {/* Author */}
              <div className="flex items-center justify-center gap-3">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
                  style={{ background: t.color }}
                >
                  {t.initials}
                </div>
                <div className="text-left">
                  <p className="font-semibold text-navy text-sm">{t.name}</p>
                  <p className="text-xs text-muted">
                    {t.title}, {t.company}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-12">
            <button
              onClick={() => go(-1)}
              className="w-10 h-10 rounded-full border border-[#E2E8F0] bg-white flex items-center justify-center text-muted hover:text-navy hover:border-navy transition-colors shadow-card"
              aria-label="Previous"
            >
              <ChevronLeft size={18} />
            </button>

            {/* Dots */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > current ? 1 : -1);
                    setCurrent(i);
                  }}
                  className="transition-all duration-300"
                  aria-label={`Go to testimonial ${i + 1}`}
                >
                  <span
                    className="block rounded-full transition-all duration-300"
                    style={{
                      width: i === current ? 24 : 8,
                      height: 8,
                      background:
                        i === current ? testimonials[i].color : "#CBD5E1",
                    }}
                  />
                </button>
              ))}
            </div>

            <button
              onClick={() => go(1)}
              className="w-10 h-10 rounded-full border border-[#E2E8F0] bg-white flex items-center justify-center text-muted hover:text-navy hover:border-navy transition-colors shadow-card"
              aria-label="Next"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
