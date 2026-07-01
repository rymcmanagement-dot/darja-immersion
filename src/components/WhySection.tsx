"use client";

import { motion } from "framer-motion";
import { MessageCircleHeart, Landmark, Users } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries";

const ICONS = [MessageCircleHeart, Landmark, Users];
const COLORS = ["bg-burgundy", "bg-green", "bg-ink"];

export default function WhySection({ dict }: { dict: Dictionary }) {
  return (
    <section className="py-24 md:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-16"
        >
          <span className="text-xs font-semibold tracking-widest uppercase text-burgundy">
            {dict.why.eyebrow}
          </span>
          <h2 className="mt-4 text-3xl md:text-5xl font-extrabold leading-tight text-balance">
            {dict.why.title}
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {dict.why.cards.map((c, i) => {
            const Icon = ICONS[i];
            return (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="group rounded-3xl p-8 md:p-10 bg-white border border-ink/5 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className={`w-14 h-14 rounded-2xl ${COLORS[i]} flex items-center justify-center mb-7`}>
                  <Icon className="text-cream" size={26} />
                </div>
                <h3 className="text-xl font-bold mb-3">{c.title}</h3>
                <p className="text-ink/65 leading-relaxed">{c.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
