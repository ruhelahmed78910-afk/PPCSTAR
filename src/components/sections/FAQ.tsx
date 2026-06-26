"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { fadeUp, stagger } from "@/lib/animations";

const faqs = [
  {
    question: "How much should I spend on ads to see results?",
    answer:
      "There's no single answer — it depends on your industry, competition, and goals. That said, we typically see meaningful traction starting from £1,500–£3,000/month for Google Ads and £2,000+/month for Meta. During our strategy call, we'll give you a realistic budget recommendation based on your specific market and objectives. We won't recommend spending more than you need to.",
  },
  {
    question: "How quickly can I expect to see results?",
    answer:
      "Google Ads can generate leads within the first week of launch. Meta Ads typically need 2–4 weeks for the algorithm to optimise and exit the learning phase. For meaningful, reliable data and ROI, plan for a 60–90 day window. We set realistic expectations from day one — and we've consistently delivered measurable improvements within the first 30 days for most clients.",
  },
  {
    question: "Do you work with businesses in my industry?",
    answer:
      "We work with local service businesses, eCommerce brands, and SaaS companies across a wide range of industries — including home services, healthcare, legal, professional services, retail, and B2B software. During our strategy call, we'll let you know if we have direct experience in your vertical and what results we've achieved there. We only take on clients we're confident we can help.",
  },
  {
    question: "How does reporting and communication work?",
    answer:
      "You get monthly performance reports with plain-English commentary — no data dumps or vanity metrics. You'll also have access to a live dashboard showing your campaigns in real time. We communicate primarily via Slack or email, with monthly strategy calls to review performance and plan ahead. You'll always know exactly what's happening with your campaigns and why.",
  },
  {
    question: "What ad platforms do you manage?",
    answer:
      "We specialise in Google Ads (Search, Shopping, Display, Performance Max), Meta Ads (Facebook and Instagram), and YouTube Advertising. We also manage Bing Ads for clients where it makes strategic sense. For each platform, we don't just 'run ads' — we build full-funnel strategies including landing page optimisation and conversion tracking to ensure every pound of ad spend is working as hard as possible.",
  },
  {
    question: "What makes PPC STAR different from other PPC agencies?",
    answer:
      "Most agencies sell hours. We sell outcomes. Our campaigns are built around your revenue goals — not vanity metrics like impressions or click-through rates. We combine strategic thinking with genuine technical expertise, and we never hide behind complicated dashboards. You'll always know what we're doing, why, and what it's delivering. We also don't lock you into long-term contracts — we earn your business every month.",
  },
];

function FAQItem({
  question,
  answer,
  index,
}: {
  question: string;
  answer: string;
  index: number;
}) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      variants={fadeUp}
      className="border border-[#E2E8F0] rounded-2xl overflow-hidden bg-white"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-6 text-left gap-4 hover:bg-surface/50 transition-colors"
      >
        <span className="font-semibold text-navy text-base pr-4">{question}</span>
        <span className="flex-shrink-0 w-8 h-8 rounded-full bg-surface border border-[#E2E8F0] flex items-center justify-center transition-colors">
          {open ? (
            <Minus size={14} className="text-blue" />
          ) : (
            <Plus size={14} className="text-muted" />
          )}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 border-t border-[#E2E8F0]">
              <p className="text-muted text-sm leading-relaxed pt-4">{answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function FAQ() {
  return (
    <section id="faq" className="bg-white py-24 lg:py-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <SectionHeading
            eyebrow="FAQ"
            heading="Frequently Asked Questions"
            subheading="Everything you need to know before booking a strategy call. Have more questions? We're happy to answer them directly."
          />
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-5%" }}
          className="mt-12 flex flex-col gap-3"
        >
          {faqs.map((faq, index) => (
            <FAQItem key={index} {...faq} index={index} />
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <p className="text-sm text-muted mb-3">
            Still have questions?
          </p>
          <a
            href="#contact"
            className="text-blue font-semibold text-sm hover:text-blue-light transition-colors underline underline-offset-2"
          >
            Ask us directly →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
