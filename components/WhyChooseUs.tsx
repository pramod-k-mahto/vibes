"use client";

import { motion } from "framer-motion";
import { HeartHandshake, Sparkle, Leaf, Gem } from "lucide-react";
import { whyBoonVibes } from "@/lib/data";
import SprigDivider from "./SprigDivider";

const icons = [HeartHandshake, Sparkle, Leaf, Gem];

export default function WhyChooseUs() {
  return (
    <section id="why" className="bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-xl text-center"
        >
          <p className="text-xs uppercase tracking-[0.28em] text-copper">
            Why Boon Vibes
          </p>
          <h2 className="mt-4 font-display text-4xl text-espresso md:text-5xl">
            Designed Around You
          </h2>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {whyBoonVibes.map((item, i) => {
            const Icon = icons[i % icons.length];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="text-center"
              >
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-copper/50 text-copper">
                  <Icon size={20} strokeWidth={1.5} />
                </span>
                <h3 className="mt-5 font-display text-xl text-espresso">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        <SprigDivider className="mt-16" />
      </div>
    </section>
  );
}
