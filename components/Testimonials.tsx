"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { testimonials } from "@/lib/data";

export default function Testimonials() {
  return (
    <section className="bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center font-display text-4xl text-espresso md:text-5xl"
        >
          Loved by Our Clients
        </motion.h2>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl border border-blush/70 bg-cream-deep/60 p-8"
            >
              <div className="flex gap-1 text-copper">
                {Array.from({ length: t.rating }).map((_, s) => (
                  <Star key={s} size={16} fill="#B9836B" strokeWidth={0} />
                ))}
              </div>
              <p className="mt-5 leading-relaxed text-ink-soft">
                &ldquo;{t.review}&rdquo;
              </p>
              <p className="mt-6 font-display text-lg text-espresso">
                {t.name}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
