"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import TiltCharacter from "./TiltCharacter";
import type { Dictionary } from "@/i18n/dictionaries";

export default function ConversationsSection({ dict }: { dict: Dictionary }) {
  return (
    <section id="conversations" className="py-24 md:py-32 bg-cream">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-16"
        >
          <span className="text-xs font-semibold tracking-widest uppercase text-burgundy">
            {dict.conversations.eyebrow}
          </span>
          <h2 className="mt-4 text-3xl md:text-5xl font-extrabold leading-tight text-balance">
            {dict.conversations.title}
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-[160px_1fr_160px] gap-6 items-end">
          <div className="hidden md:block">
            <TiltCharacter intensity={8}>
              <Image
                src="/characters/man-badge.png"
                alt="Personnage Darja Immersion"
                width={540}
                height={572}
                className="w-full max-w-[160px] h-auto"
              />
            </TiltCharacter>
          </div>

          <div className="flex flex-col gap-5">
            {dict.conversations.exchange.map((m, i) => {
              const side = i % 2 === 0 ? "left" : "right";
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: side === "left" ? -24 : 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className={`max-w-md ${side === "right" ? "self-end" : "self-start"}`}
                >
                  <div
                    className={`rounded-3xl px-6 py-4 shadow-md ${
                      side === "left"
                        ? "bg-green text-cream rounded-bl-md"
                        : "bg-burgundy text-cream rounded-br-md"
                    }`}
                  >
                    <p className="text-xl font-bold mb-1" dir="rtl">
                      {m.arabic}
                    </p>
                    <p className="text-sm font-semibold text-cream/90">{m.latin}</p>
                    <p className="text-xs text-cream/60 mt-1 italic">{m.translation}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="hidden md:block">
            <TiltCharacter intensity={8}>
              <Image
                src="/characters/woman-badge.png"
                alt="Personnage Darja Immersion"
                width={490}
                height={548}
                className="w-full max-w-[160px] h-auto"
              />
            </TiltCharacter>
          </div>
        </div>
      </div>
    </section>
  );
}
