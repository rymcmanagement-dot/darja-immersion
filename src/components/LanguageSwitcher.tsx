"use client";

import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { locales, localeNames, localeFlags, type Locale } from "@/i18n/config";

function persistLocaleCookie(target: Locale) {
  document.cookie = `NEXT_LOCALE=${target}; path=/; max-age=31536000`;
}

export default function LanguageSwitcher({
  locale,
  label,
  variant = "light",
}: {
  locale: Locale;
  label: string;
  variant?: "light" | "dark";
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  function switchTo(target: Locale) {
    if (target === locale) {
      setOpen(false);
      return;
    }
    const rest = pathname.split("/").slice(2).join("/");
    persistLocaleCookie(target);
    router.push(`/${target}${rest ? `/${rest}` : ""}`);
    setOpen(false);
  }

  const colorClasses =
    variant === "dark"
      ? "text-cream/85 hover:text-cream border-cream/25 hover:border-cream/50"
      : "text-ink/75 hover:text-ink border-ink/15 hover:border-ink/30";

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={label}
        className={`flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm font-medium transition-colors ${colorClasses}`}
      >
        <span aria-hidden="true">{localeFlags[locale]}</span>
        <span className="uppercase text-xs tracking-wide">{locale}</span>
        <ChevronDown size={14} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      <AnimatePresence>
        {open && (
          <>
            <button
              className="fixed inset-0 z-40 cursor-default"
              onClick={() => setOpen(false)}
              aria-hidden="true"
              tabIndex={-1}
            />
            <motion.ul
              initial={{ opacity: 0, y: -6, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.97 }}
              transition={{ duration: 0.15 }}
              role="listbox"
              className="absolute right-0 mt-2 w-44 rounded-2xl bg-white shadow-2xl ring-1 ring-ink/10 overflow-hidden z-50 py-1.5"
            >
              {locales.map((l) => (
                <li key={l}>
                  <button
                    role="option"
                    aria-selected={l === locale}
                    onClick={() => switchTo(l)}
                    className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-left hover:bg-cream transition-colors ${
                      l === locale ? "font-semibold text-burgundy" : "text-ink/80"
                    }`}
                  >
                    <span aria-hidden="true">{localeFlags[l]}</span>
                    {localeNames[l]}
                  </button>
                </li>
              ))}
            </motion.ul>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
