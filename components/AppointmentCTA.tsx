"use client";

import { motion } from "framer-motion";

export default function AppointmentCTA() {
  return (
    <section id="appointment" className="bg-espresso py-24 md:py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-2xl px-6 text-center"
      >
        <h2 className="font-display text-4xl text-cream md:text-5xl">
          Ready to Feel Your Best?
        </h2>
        <p className="mt-5 leading-relaxed text-cream/80">
          Take a little time for yourself. Your next beauty and wellness
          experience is waiting.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-5">
          <a
            href="#contact"
            className="rounded-full bg-copper px-9 py-3.5 text-sm uppercase tracking-[0.12em] text-cream transition hover:bg-cream hover:text-espresso"
          >
            Book an Appointment
          </a>
          <a
            href="#contact"
            className="text-sm uppercase tracking-[0.12em] text-cream underline decoration-copper decoration-1 underline-offset-8 transition hover:text-copper"
          >
            Contact Us
          </a>
        </div>
      </motion.div>
    </section>
  );
}
