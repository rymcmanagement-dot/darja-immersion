"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Nav({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const [open, setOpen] = useState(false);

  const LINKS = [
    { href: "#method", label: dict.nav.method },
    { href: "#conversations", label: dict.nav.conversations },
    { href: "#discover", label: dict.nav.discover },
    { href: "#testimonials", label: dict.nav.stories },
    { href: "#faq", label: dict.nav.faq },
  ];

  return (
    <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-cream/80 border-b border-ink/5">
      <nav className="max-w-7xl mx-auto px-6 md:px-10 h-18 flex items-center justify-between py-4">
        <Link href={`/${locale}`} className="font-extrabold text-xl tracking-tight text-burgundy">
          DARJA <span className="text-green font-medium text-xs tracking-[0.2em] uppercase block -mt-1">Immersion</span>
        </Link>

        <ul className="hidden lg:flex items-center gap-9 text-sm font-medium text-ink/80">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-burgundy transition-colors">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-4">
          <LanguageSwitcher locale={locale} label={dict.nav.langLabel} />
          <a
            href="#start"
            className="rounded-full bg-burgundy text-cream px-6 py-2.5 text-sm font-semibold hover:bg-burgundy-light transition-colors"
          >
            {dict.nav.cta}
          </a>
        </div>

        <div className="lg:hidden flex items-center gap-2">
          <LanguageSwitcher locale={locale} label={dict.nav.langLabel} />
          <button
            className="p-2 text-ink"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="lg:hidden bg-cream border-t border-ink/5 px-6 py-6 flex flex-col gap-5"
        >
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-base font-medium">
              {l.label}
            </a>
          ))}
          <a
            href="#start"
            onClick={() => setOpen(false)}
            className="rounded-full bg-burgundy text-cream px-6 py-3 text-center text-sm font-semibold"
          >
            {dict.nav.cta}
          </a>
        </motion.div>
      )}
    </header>
  );
}
