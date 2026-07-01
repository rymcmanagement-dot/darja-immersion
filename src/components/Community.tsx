"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import TiltCharacter from "./TiltCharacter";
import type { Dictionary } from "@/i18n/dictionaries";

export default function Community({ dict }: { dict: Dictionary }) {
  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-semibold tracking-widest uppercase text-green">
              {dict.community.eyebrow}
            </span>
            <h2 className="mt-4 text-3xl md:text-5xl font-extrabold leading-tight text-balance">
              {dict.community.title}
            </h2>
            <p className="mt-6 text-ink/65 leading-relaxed max-w-md">{dict.community.desc}</p>

            <div className="mt-10 grid grid-cols-2 gap-6 max-w-md">
              {dict.community.stats.map((s) => (
                <div key={s.label}>
                  <p className="text-xl font-extrabold text-burgundy">{s.value}</p>
                  <p className="text-sm text-ink/55 mt-1">{s.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="relative rounded-[2.5rem] bg-cream p-8 md:p-12 grid grid-cols-2 gap-8 items-center"
          >
            <TiltCharacter intensity={9}>
              <Image
                src="/characters/man-badge.png"
                alt="Personnage Darja Immersion"
                width={540}
                height={572}
                className="w-full h-auto"
              />
            </TiltCharacter>
            <TiltCharacter intensity={9}>
              <Image
                src="/characters/woman-badge.png"
                alt="Personnage Darja Immersion"
                width={490}
                height={548}
                className="w-full h-auto"
              />
            </TiltCharacter>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
