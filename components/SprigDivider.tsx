"use client";

import { motion } from "framer-motion";

/**
 * The page's signature element — a redrawn version of the ring + sprig
 * from the Boon Vibes logo, used as a section divider. The arc traces
 * itself in on scroll instead of just fading, echoing the brand mark
 * structurally rather than decoratively.
 */
export default function SprigDivider({
  flip = false,
  className = "",
}: {
  flip?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`flex justify-center py-2 ${className}`}
    >
      <svg
        width="120"
        height="48"
        viewBox="0 0 120 48"
        fill="none"
        className={flip ? "-scale-x-100" : ""}
      >
        <motion.path
          d="M4 24C4 11 15 2 28 2c11 0 20 7 20 18s-9 18-20 18C15 38 4 37 4 24Z"
          stroke="#B9836B"
          strokeWidth="1.4"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: "easeInOut" }}
        />
        <motion.path
          d="M52 24h20M72 24l-8-7M72 24l-8 7M78 24l10-6M78 24l10 6M84 24l12-3M84 24l12 3"
          stroke="#B9836B"
          strokeWidth="1.4"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.5, ease: "easeInOut" }}
        />
      </svg>
    </div>
  );
}
