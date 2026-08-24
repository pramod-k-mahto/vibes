"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Experience() {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="relative h-[560px] w-full md:h-[640px]">
        <Image
          src="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=1600&q=80"
          alt="A quiet moment of self-care at Boon Vibes"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-espresso/55" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 flex items-center justify-center px-6 text-center"
      >
        <div className="max-w-xl">
          <p className="text-xs uppercase tracking-[0.28em] text-blush">
            Featured Experience
          </p>
          <h2 className="mt-5 font-display text-4xl leading-tight text-cream md:text-5xl">
            Your Time. Your Glow. Your Vibe.
          </h2>
          <p className="mt-6 text-cream/85 leading-relaxed">
            Set aside a moment that belongs only to you — Boon Vibes is where
            that time turns into something you can see and feel.
          </p>
          <a
            href="#appointment"
            className="mt-8 inline-block rounded-full bg-cream px-8 py-3.5 text-sm uppercase tracking-[0.12em] text-espresso transition hover:bg-copper hover:text-cream"
          >
            Book Your Experience
          </a>
        </div>
      </motion.div>
    </section>
  );
}
