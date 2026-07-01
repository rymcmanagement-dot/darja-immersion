import Link from "next/link";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";

export default function Footer({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  return (
    <footer className="bg-ink text-cream/70 py-12">
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <p className="font-extrabold text-cream text-lg">DARJA IMMERSION</p>
          <p className="text-sm mt-1">{dict.footer.tagline}</p>
        </div>
        <nav className="flex gap-8 text-sm">
          <a href="#method" className="hover:text-cream transition-colors">{dict.footer.method}</a>
          <a href="#testimonials" className="hover:text-cream transition-colors">{dict.footer.stories}</a>
          <a href="#faq" className="hover:text-cream transition-colors">{dict.footer.faq}</a>
        </nav>
        <p className="text-xs text-cream/40">
          © {new Date().getFullYear()} Darja Immersion. {dict.footer.rights}
        </p>
      </div>
      <p className="sr-only">
        <Link href={locale === "fr" ? "/en" : "/fr"}>
          {locale === "fr" ? "English version" : "Version française"}
        </Link>
      </p>
    </footer>
  );
}
