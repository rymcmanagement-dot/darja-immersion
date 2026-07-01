"use client";

import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck } from "lucide-react";
import FloatingWords from "./FloatingWords";
import type { Dictionary } from "@/i18n/dictionaries";

export default function FinalCTA({ dict }: { dict: Dictionary }) {
  return (
    <section id="start" className="relative py-28 md:py-36 bg-burgundy overflow-hidden">
      <FloatingWords />
      <div className="relative max-w-3xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-extrabold text-cream leading-tight text-balance"
        >
          {dict.finalCta.title}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-5 text-cream/75 text-lg"
        >
          {dict.finalCta.subtitle}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10"
        >
          <a
            href="#"
            className="group inline-flex items-center gap-2 rounded-full bg-cream text-burgundy px-9 py-4 font-bold text-lg hover:bg-white transition-colors shadow-xl"
          >
            {dict.finalCta.cta}
            <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
          </a>
          <p className="mt-5 flex items-center justify-center gap-1.5 text-sm text-cream/70">
            <ShieldCheck size={16} />
            {dict.finalCta.reassurance}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
