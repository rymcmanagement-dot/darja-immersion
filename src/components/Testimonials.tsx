"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries";

export default function Testimonials({ dict }: { dict: Dictionary }) {
  return (
    <section id="testimonials" className="py-24 md:py-32 bg-cream">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-16"
        >
          <span className="text-xs font-semibold tracking-widest uppercase text-burgundy">
            {dict.testimonials.eyebrow}
          </span>
          <h2 className="mt-4 text-3xl md:text-5xl font-extrabold leading-tight text-balance">
            {dict.testimonials.title}
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {dict.testimonials.quotes.map((q, i) => (
            <motion.figure
              key={q.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="flex flex-col rounded-3xl bg-white border border-ink/5 p-7"
            >
              <div className="flex items-center justify-between mb-5">
                <Quote className="text-burgundy" size={28} />
                <div className="flex gap-0.5" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} size={14} className="fill-burgundy text-burgundy" />
                  ))}
                </div>
              </div>
              <blockquote className="text-lg leading-relaxed text-ink/85 flex-1">
                “{q.quote}”
              </blockquote>
              <figcaption className="mt-6 pt-6 border-t border-ink/10">
                <p className="font-bold">{q.name}</p>
                <p className="text-sm text-ink/55">{q.role}</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
