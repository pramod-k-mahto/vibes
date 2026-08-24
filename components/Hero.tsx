"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-cream pb-20 pt-36 md:pb-28 md:pt-44"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 md:grid-cols-2 md:px-10">
        <div>
          <motion.p
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="text-xs uppercase tracking-[0.28em] text-copper"
          >
            Beauty &amp; Wellness Salon
          </motion.p>

          <motion.h1
            initial="hidden"
            animate="show"
            custom={1}
            variants={fadeUp}
            className="mt-5 font-display text-5xl leading-[1.08] text-espresso md:text-6xl lg:text-7xl"
          >
            Look Good.
            <br />
            Feel Good.
          </motion.h1>

          <motion.p
            initial="hidden"
            animate="show"
            custom={2}
            variants={fadeUp}
            className="mt-6 max-w-md text-base leading-relaxed text-ink-soft md:text-lg"
          >
            Your beauty, wellness and self-care experience — thoughtfully
            designed around you.
          </motion.p>

          <motion.div
            initial="hidden"
            animate="show"
            custom={3}
            variants={fadeUp}
            className="mt-10 flex flex-wrap items-center gap-5"
          >
            <a
              href="#appointment"
              className="rounded-full bg-espresso px-8 py-3.5 text-sm uppercase tracking-[0.12em] text-cream transition hover:bg-copper"
            >
              Book an Appointment
            </a>
            <a
              href="#services"
              className="text-sm uppercase tracking-[0.12em] text-espresso underline decoration-copper decoration-1 underline-offset-8 transition hover:text-copper"
            >
              Explore Services
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto aspect-[4/5] w-full max-w-md"
        >
          <div className="absolute -inset-4 rounded-[2.5rem] border border-copper/40" />
          <Image
            src="https://images.unsplash.com/photo-1616394158624-cc2b04099cf9?auto=format&fit=crop&w=900&q=80"
            alt="Boon Vibes beauty and wellness experience"
            fill
            priority
            sizes="(min-width: 768px) 420px, 90vw"
            className="rounded-[2rem] object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}
