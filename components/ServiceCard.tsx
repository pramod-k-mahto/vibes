"use client";

import { motion } from "framer-motion";
import { Droplet, Eye, Sparkles, Scissors, Waves } from "lucide-react";
import type { Service } from "@/lib/data";

const iconMap = {
  waxing: Droplet,
  threading: Eye,
  facial: Sparkles,
  haircut: Scissors,
  massage: Waves,
};

export default function ServiceCard({
  service,
  index,
}: {
  service: Service;
  index: number;
}) {
  const Icon = iconMap[service.icon];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -6 }}
      className="group flex flex-col items-start rounded-2xl border border-blush/70 bg-cream p-8 transition-colors duration-300 hover:border-copper"
    >
      <span className="flex h-14 w-14 items-center justify-center rounded-full border border-copper/50 text-copper transition-colors duration-300 group-hover:bg-copper group-hover:text-cream">
        <Icon size={24} strokeWidth={1.5} />
      </span>

      <h3 className="mt-6 font-display text-2xl text-espresso">
        {service.name}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">
        {service.description}
      </p>

      <a
        href="#appointment"
        className="mt-6 text-xs uppercase tracking-[0.14em] text-copper underline decoration-copper/50 underline-offset-4 transition group-hover:text-espresso"
      >
        Book Now
      </a>
    </motion.div>
  );
}
