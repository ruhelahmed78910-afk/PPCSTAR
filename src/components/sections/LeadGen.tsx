"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight, Shield, Clock, Users } from "lucide-react";
import { fadeUp, stagger } from "@/lib/animations";

const trustPoints = [
  {
    icon: Clock,
    text: "30-minute call, no obligation",
  },
  {
    icon: Shield,
    text: "100% confidential — your data stays private",
  },
  {
    icon: Users,
    text: "Speak directly with a senior strategist",
  },
  {
    icon: CheckCircle2,
    text: "We only take on clients we know we can help",
  },
];

const adSpendOptions = [
  "Select your monthly ad spend",
  "£1,000 – £3,000 / month",
  "£3,000 – £10,000 / month",
  "£10,000 – £30,000 / month",
  "£30,000 – £100,000 / month",
  "£100,000+ / month",
];

export function LeadGen() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      company: (form.elements.namedItem("company") as HTMLInputElement).value,
      adspend: (form.elements.namedItem("adspend") as HTMLSelectElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Failed");
      setSubmitted(true);
    } catch {
      alert("Something went wrong. Please email us directly at hello@ppcstar.co.uk");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="bg-navy py-24 lg:py-32 relative overflow-hidden">
      {/* Background decoration */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 80% 50%, rgba(37,99,235,0.15) 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: "linear-gradient(to right, transparent, rgba(59,130,246,0.4), transparent)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.p
              variants={fadeUp}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-blue-light mb-5"
            >
              <span className="w-5 h-px bg-blue-light" />
              Free Strategy Call
              <span className="w-5 h-px bg-blue-light" />
            </motion.p>

            <motion.h2
              variants={fadeUp}
              className="font-extrabold text-white text-3xl sm:text-4xl lg:text-5xl leading-tight tracking-tight mb-6"
            >
              Ready to Grow{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #3B82F6 0%, #60A5FA 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Faster?
              </span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="text-muted-light text-lg leading-relaxed mb-10 max-w-lg"
            >
              Book a free 30-minute strategy call and discover exactly where your
              biggest growth opportunities are hiding — and what it would take to
              unlock them.
            </motion.p>

            <motion.ul
              variants={stagger}
              className="flex flex-col gap-4"
            >
              {trustPoints.map(({ icon: Icon, text }) => (
                <motion.li
                  key={text}
                  variants={fadeUp}
                  className="flex items-center gap-3"
                >
                  <div className="w-8 h-8 rounded-lg bg-blue/20 flex items-center justify-center flex-shrink-0">
                    <Icon size={15} className="text-blue-light" />
                  </div>
                  <span className="text-sm text-muted-light">{text}</span>
                </motion.li>
              ))}
            </motion.ul>

            {/* Social proof */}
            <motion.div
              variants={fadeUp}
              className="mt-10 flex items-center gap-4 pt-8 border-t border-navy-light"
            >
              {/* Avatar stack */}
              <div className="flex -space-x-2.5">
                {["JW", "SC", "DO", "RT"].map((initials, i) => (
                  <div
                    key={initials}
                    className="w-9 h-9 rounded-full border-2 border-navy flex items-center justify-center text-[10px] font-bold text-white flex-shrink-0"
                    style={{
                      background: ["#2563EB", "#EC4899", "#8B5CF6", "#F59E0B"][i],
                    }}
                  >
                    {initials}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-0.5 mb-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} width="11" height="11" viewBox="0 0 11 11" fill="#F59E0B">
                      <path d="M5.5 1L6.8 4.1H10.2L7.4 6.1L8.5 9.3L5.5 7.4L2.5 9.3L3.6 6.1L0.8 4.1H4.2L5.5 1Z" />
                    </svg>
                  ))}
                </div>
                <p className="text-xs text-muted-light">
                  Trusted by <span className="text-white font-semibold">120+</span> businesses
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="bg-white rounded-2xl p-8 shadow-premium">
              {submitted ? (
                <div className="flex flex-col items-center text-center py-8">
                  <div className="w-16 h-16 rounded-full bg-success-pale flex items-center justify-center mb-5">
                    <CheckCircle2 size={30} className="text-success" />
                  </div>
                  <h3 className="text-xl font-bold text-navy mb-2">
                    You&apos;re booked in!
                  </h3>
                  <p className="text-sm text-muted max-w-xs leading-relaxed">
                    We&apos;ll review your submission and send you a calendar link within the next hour. Looking forward to speaking with you.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div>
                    <h3 className="text-xl font-bold text-navy mb-1">
                      Get My Free Growth Plan
                    </h3>
                    <p className="text-sm text-muted">
                      Fill in your details and we&apos;ll be in touch within 2 hours.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-xs font-semibold text-navy mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        placeholder="John Smith"
                        className="w-full px-4 py-3 rounded-xl border border-[#E2E8F0] text-sm text-navy placeholder:text-muted-light focus:outline-none focus:border-blue focus:ring-2 focus:ring-blue/20 transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold text-navy mb-1.5"
                      >
                        Work Email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        placeholder="john@company.com"
                        className="w-full px-4 py-3 rounded-xl border border-[#E2E8F0] text-sm text-navy placeholder:text-muted-light focus:outline-none focus:border-blue focus:ring-2 focus:ring-blue/20 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="company"
                      className="block text-xs font-semibold text-navy mb-1.5"
                    >
                      Company Name
                    </label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      required
                      placeholder="Your company"
                      className="w-full px-4 py-3 rounded-xl border border-[#E2E8F0] text-sm text-navy placeholder:text-muted-light focus:outline-none focus:border-blue focus:ring-2 focus:ring-blue/20 transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="adspend"
                      className="block text-xs font-semibold text-navy mb-1.5"
                    >
                      Monthly Ad Spend
                    </label>
                    <select
                      id="adspend"
                      name="adspend"
                      required
                      defaultValue=""
                      className="w-full px-4 py-3 rounded-xl border border-[#E2E8F0] text-sm text-navy focus:outline-none focus:border-blue focus:ring-2 focus:ring-blue/20 transition-colors bg-white appearance-none"
                    >
                      <option value="" disabled>
                        Select your monthly ad spend
                      </option>
                      {adSpendOptions.slice(1).map((o) => (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-semibold text-navy mb-1.5"
                    >
                      What&apos;s your biggest challenge right now?{" "}
                      <span className="font-normal text-muted">(optional)</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={3}
                      placeholder="Tell us about your current ads situation and what you're trying to achieve..."
                      className="w-full px-4 py-3 rounded-xl border border-[#E2E8F0] text-sm text-navy placeholder:text-muted-light focus:outline-none focus:border-blue focus:ring-2 focus:ring-blue/20 transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 py-4 rounded-xl gradient-bg text-white font-semibold text-sm shadow-blue hover:opacity-90 active:scale-[0.98] transition-all duration-200 disabled:opacity-70 mt-1"
                  >
                    {loading ? (
                      <>
                        <svg
                          className="animate-spin"
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path d="M21 12a9 9 0 11-6.219-8.56" />
                        </svg>
                        Submitting…
                      </>
                    ) : (
                      <>
                        Get My Free Growth Plan
                        <ArrowRight size={16} />
                      </>
                    )}
                  </button>

                  <p className="text-center text-[11px] text-muted">
                    No spam. No hard sell. Just an honest conversation about
                    your growth potential.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
