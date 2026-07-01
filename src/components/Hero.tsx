"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, PlayCircle, ShieldCheck, Users } from "lucide-react";
import FloatingWords from "./FloatingWords";
import TiltCharacter from "./TiltCharacter";
import { CALENDLY_URL } from "@/lib/links";
import type { Dictionary } from "@/i18n/dictionaries";

export default function Hero({ dict }: { dict: Dictionary }) {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28 bg-cream">
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-block rounded-full bg-green/10 text-green px-4 py-1.5 text-xs font-semibold tracking-widest uppercase mb-6">
            {dict.hero.badge}
          </span>
          <h1 className="text-balance text-4xl md:text-6xl font-extrabold leading-[1.05] text-ink">
            {dict.hero.title1}
            <span className="text-burgundy">{dict.hero.titleHighlight}</span>
            {dict.hero.title2}
          </h1>
          <p className="mt-6 text-lg text-ink/70 max-w-lg leading-relaxed">
            {dict.hero.subtitle}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#start"
              className="group inline-flex items-center gap-2 rounded-full bg-burgundy text-cream px-7 py-3.5 font-semibold hover:bg-burgundy-light transition-colors shadow-lg shadow-burgundy/20"
            >
              {dict.hero.ctaPrimary}
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-2 border-green text-green px-7 py-3.5 font-semibold hover:bg-green hover:text-cream transition-colors"
            >
              <PlayCircle size={18} />
              {dict.hero.ctaSecondary}
            </a>
          </div>

          <p className="mt-5 flex items-center gap-1.5 text-sm text-ink/55">
            <ShieldCheck size={16} className="text-green" />
            {dict.hero.reassurance}
          </p>

          <p className="mt-10 flex items-center gap-2 text-sm text-ink/60 max-w-sm">
            <Users size={18} className="text-burgundy shrink-0" />
            {dict.hero.communityLine}
          </p>
        </motion.div>

        <div className="relative h-[420px] md:h-[560px]">
          <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-green via-green to-burgundy overflow-hidden">
            <FloatingWords />
          </div>

          <motion.div
            className="absolute left-[6%] bottom-[8%] w-[42%]"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <TiltCharacter intensity={10}>
              <Image
                src="/characters/man-badge.png"
                alt="Personnage Darja Immersion"
                width={540}
                height={572}
                className="w-full h-auto"
                priority
              />
            </TiltCharacter>
          </motion.div>

          <motion.div
            className="absolute right-[6%] top-[10%] w-[40%]"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <TiltCharacter intensity={10}>
              <Image
                src="/characters/woman-badge.png"
                alt="Personnage Darja Immersion"
                width={490}
                height={548}
                className="w-full h-auto"
                priority
              />
            </TiltCharacter>
          </motion.div>

          <motion.div
            className="absolute right-[14%] bottom-[20%] bg-cream rounded-2xl rounded-bl-sm px-4 py-2 shadow-xl"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 1 }}
          >
            <p className="text-sm font-bold text-ink">واش راك؟ 👋</p>
            <p className="text-xs text-ink/50">{dict.hero.bubbleTranslation}</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
