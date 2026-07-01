"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries";

export default function StickyMobileCta({ dict }: { dict: Dictionary }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 600);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="lg:hidden fixed bottom-0 inset-x-0 z-40 p-4 bg-cream/95 backdrop-blur-md border-t border-ink/10"
        >
          <a
            href="#start"
            className="flex items-center justify-center gap-2 rounded-full bg-burgundy text-cream px-6 py-3.5 font-semibold shadow-lg"
          >
            {dict.nav.cta}
            <ArrowRight size={18} />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
