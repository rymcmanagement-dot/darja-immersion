"use client";

import { motion } from "framer-motion";
import { Headphones, Sparkles, NotebookPen, Mic, CalendarCheck, ArrowRight } from "lucide-react";
import { CALENDLY_URL } from "@/lib/links";
import type { Dictionary } from "@/i18n/dictionaries";

const ICONS = [Headphones, Sparkles, NotebookPen, Mic];

export default function MethodSection({ dict }: { dict: Dictionary }) {
  return (
    <section id="method" className="py-24 md:py-32 bg-green relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-20 text-cream"
        >
          <span className="text-xs font-semibold tracking-widest uppercase text-cream/70">
            {dict.method.eyebrow}
          </span>
          <h2 className="mt-4 text-3xl md:text-5xl font-extrabold leading-tight text-balance">
            {dict.method.title}
          </h2>
        </motion.div>

        <div className="relative">
          <div className="hidden md:block absolute top-9 left-0 right-0 h-px bg-cream/20" />
          <div className="grid md:grid-cols-4 gap-10 md:gap-6">
            {dict.method.steps.map((s, i) => {
              const Icon = ICONS[i];
              return (
                <motion.div
                  key={s.n}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.6, delay: i * 0.15 }}
                  className="relative"
                >
                  <div className="w-[72px] h-[72px] rounded-full bg-cream text-green flex items-center justify-center mb-6 relative z-10 shadow-lg">
                    <Icon size={28} />
                  </div>
                  <p className="text-cream/40 font-extrabold text-sm tracking-widest mb-2">{s.n}</p>
                  <h3 className="text-cream text-xl font-bold mb-2">{s.title}</h3>
                  <p className="text-cream/70 text-sm leading-relaxed">{s.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-20 rounded-3xl bg-cream/10 border border-cream/15 p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-cream text-green flex items-center justify-center shrink-0">
              <CalendarCheck size={22} />
            </div>
            <div>
              <p className="text-cream font-bold text-lg">{dict.method.cta}</p>
              <p className="text-cream/65 text-sm mt-0.5">{dict.method.ctaSub}</p>
            </div>
          </div>
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full bg-cream text-green px-7 py-3.5 font-semibold hover:bg-white transition-colors whitespace-nowrap shrink-0"
          >
            {dict.method.cta}
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
