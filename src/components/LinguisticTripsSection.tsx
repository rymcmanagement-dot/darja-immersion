"use client";

import { motion } from "framer-motion";
import type { Dictionary } from "@/i18n/dictionaries";

export default function LinguisticTripsSection({ dict }: { dict: Dictionary }) {
  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="max-w-4xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="inline-block rounded-full bg-green/10 text-green px-4 py-1.5 text-xs font-semibold tracking-widest uppercase mb-6">
            {dict.linguisticTrips.badge}
          </div>

          <h2 className="text-3xl md:text-5xl font-extrabold leading-tight text-balance text-ink mb-6">
            {dict.linguisticTrips.title}
          </h2>

          <p className="text-lg text-ink/65 leading-relaxed max-w-2xl mx-auto">
            {dict.linguisticTrips.desc}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
