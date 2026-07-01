"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, CheckCircle2, ArrowRight } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries";

export default function LeadCapture({ dict }: { dict: Dictionary }) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  }

  return (
    <section className="py-20 md:py-28 bg-green">
      <div className="max-w-3xl mx-auto px-6 md:px-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-xs font-semibold tracking-widest uppercase text-cream/70">
            {dict.leadCapture.eyebrow}
          </span>
          <h2 className="mt-4 text-3xl md:text-4xl font-extrabold text-cream leading-tight text-balance">
            {dict.leadCapture.title}
          </h2>
          <p className="mt-4 text-cream/75 max-w-lg mx-auto leading-relaxed">
            {dict.leadCapture.desc}
          </p>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-cream text-green px-6 py-3.5 font-semibold"
            >
              <CheckCircle2 size={20} />
              {dict.leadCapture.success}
            </motion.div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <div className="relative flex-1">
                <Mail
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-ink/40"
                  aria-hidden="true"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={dict.leadCapture.placeholder}
                  aria-label={dict.leadCapture.placeholder}
                  className="w-full rounded-full bg-cream pl-11 pr-4 py-3.5 text-ink placeholder:text-ink/40 outline-none ring-2 ring-transparent focus:ring-burgundy transition-shadow"
                />
              </div>
              <button
                type="submit"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-burgundy text-cream px-6 py-3.5 font-semibold hover:bg-burgundy-light transition-colors whitespace-nowrap"
              >
                {dict.leadCapture.cta}
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </button>
            </form>
          )}

          <p className="mt-4 text-xs text-cream/55">{dict.leadCapture.disclaimer}</p>
        </motion.div>
      </div>
    </section>
  );
}
