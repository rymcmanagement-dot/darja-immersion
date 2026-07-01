"use client";

import { motion } from "framer-motion";
import type { Dictionary } from "@/i18n/dictionaries";

export default function DiscoverSection({ dict }: { dict: Dictionary }) {
  return (
    <section id="discover" className="py-24 md:py-32 bg-burgundy text-cream relative overflow-hidden">
      <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-cream/5" />
      <div className="absolute -bottom-32 -left-32 w-80 h-80 rounded-full bg-cream/5" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-16"
        >
          <span className="text-xs font-semibold tracking-widest uppercase text-cream/70">
            {dict.discover.eyebrow}
          </span>
          <h2 className="mt-4 text-3xl md:text-5xl font-extrabold leading-tight text-balance">
            {dict.discover.title}
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {dict.discover.themes.map((t, i) => (
            <motion.div
              key={t.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-3xl bg-cream/10 border border-cream/15 p-7 hover:bg-cream/15 transition-colors backdrop-blur-sm"
            >
              <span className="text-4xl">{t.emoji}</span>
              <h3 className="mt-5 text-xl font-bold">{t.title}</h3>
              <p className="mt-2 text-cream/70 text-sm leading-relaxed">{t.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
