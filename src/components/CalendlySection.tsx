"use client";

import { useEffect } from "react";
import Script from "next/script";
import { motion } from "framer-motion";
import { CALENDLY_URL } from "@/lib/links";
import type { Dictionary } from "@/i18n/dictionaries";

export default function CalendlySection({ dict }: { dict: Dictionary }) {
  useEffect(() => {
    // Re-init Calendly widget if script was already loaded (e.g. on locale switch)
    type CalendlyWindow = Window & { Calendly?: { initInlineWidget: (opts: object) => void } };
    const w = window as CalendlyWindow;
    if (w.Calendly) {
      w.Calendly.initInlineWidget({
        url: CALENDLY_URL,
        parentElement: document.getElementById("calendly-inline-widget"),
        prefill: {},
        utm: {},
      });
    }
  }, []);

  return (
    <section id="booking" className="py-24 md:py-32 bg-cream">
      <div className="max-w-4xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-xs font-semibold tracking-widest uppercase text-burgundy">
            {dict.booking.eyebrow}
          </span>
          <h2 className="mt-4 text-3xl md:text-5xl font-extrabold leading-tight text-balance">
            {dict.booking.title}
          </h2>
          <p className="mt-4 text-ink/65 leading-relaxed max-w-xl mx-auto">
            {dict.booking.desc}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="rounded-3xl overflow-hidden shadow-2xl shadow-ink/8 border border-ink/6"
        >
          <div
            id="calendly-inline-widget"
            data-url={CALENDLY_URL}
            className="min-h-[700px] w-full"
            style={{ minWidth: "320px", height: "700px" }}
          />
        </motion.div>
      </div>

      <Script
        src="https://assets.calendly.com/assets/external/widget.js"
        strategy="lazyOnload"
      />
    </section>
  );
}
