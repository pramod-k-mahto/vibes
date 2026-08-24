"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import SprigDivider from "./SprigDivider";

const reveal = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

export default function About() {
  return (
    <section id="about" className="bg-cream py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 md:grid-cols-2 md:px-10">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          variants={reveal}
          className="relative aspect-[4/5] w-full max-w-md"
        >
          <Image
            src="https://images.unsplash.com/photo-1600334129128-685c5568a7e2?auto=format&fit=crop&w=900&q=80"
            alt="Inside the Boon Vibes salon"
            fill
            sizes="(min-width: 768px) 420px, 90vw"
            className="rounded-[2rem] object-cover"
          />
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          variants={reveal}
        >
          <p className="text-xs uppercase tracking-[0.28em] text-copper">
            The Boon Vibes Experience
          </p>
          <h2 className="mt-4 font-display text-4xl leading-tight text-espresso md:text-5xl">
            Beauty Meets Wellness
          </h2>
          <p className="mt-6 max-w-lg leading-relaxed text-ink-soft">
            Boon Vibes is a place to take a break from the everyday — to
            refresh, restore and step back into your day feeling like
            yourself again. Every treatment is unhurried, every space
            considered, so you leave looking good and, more importantly,
            feeling good.
          </p>
          <SprigDivider className="mt-8 justify-start" />
        </motion.div>
      </div>
    </section>
  );
}
