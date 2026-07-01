"use client";

import { motion } from "framer-motion";

const WORDS = [
  { text: "Saha", top: "8%", left: "6%", delay: 0 },
  { text: "وايلي", top: "18%", left: "78%", delay: 0.4 },
  { text: "Yezzi", top: "62%", left: "10%", delay: 0.8 },
  { text: "بصحتك", top: "75%", left: "70%", delay: 0.2 },
  { text: "Khouya", top: "40%", left: "85%", delay: 0.6 },
  { text: "كيفاش", top: "30%", left: "2%", delay: 1 },
  { text: "Hmedoulah", top: "88%", left: "30%", delay: 0.3 },
  { text: "زعما", top: "5%", left: "45%", delay: 0.7 },
];

export default function FloatingWords({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {WORDS.map((w, i) => (
        <motion.span
          key={w.text}
          className="absolute select-none font-semibold text-cream/30 text-lg md:text-2xl whitespace-nowrap"
          style={{ top: w.top, left: w.left }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: w.delay }}
        >
          <motion.span
            className="block"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5 + i * 0.4, repeat: Infinity, ease: "easeInOut" }}
          >
            {w.text}
          </motion.span>
        </motion.span>
      ))}
    </div>
  );
}
