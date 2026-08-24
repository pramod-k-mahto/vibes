"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/lib/data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-cream/90 backdrop-blur-md shadow-[0_1px_0_0_rgba(62,44,34,0.08)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
        <Link href="#home" className="flex items-center gap-3">
          <Image
            src="/boon-vibes-logo.jpg"
            alt="Boon Vibes"
            width={44}
            height={44}
            className="rounded-full"
            priority
          />
          <span className="font-display text-lg tracking-wide text-espresso">
            Boon Vibes
          </span>
        </Link>

        <nav className="hidden items-center gap-10 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm uppercase tracking-[0.12em] text-ink-soft transition hover:text-copper focus-visible:outline-none focus-visible:text-copper"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#appointment"
          className="hidden rounded-full border border-copper px-6 py-2.5 text-sm uppercase tracking-[0.12em] text-espresso transition hover:bg-copper hover:text-cream md:inline-block"
        >
          Book an Appointment
        </a>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className="text-espresso md:hidden"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-blush/60 bg-cream px-6 py-6 md:hidden">
          <nav className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-sm uppercase tracking-[0.12em] text-ink-soft"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#appointment"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full border border-copper px-6 py-3 text-center text-sm uppercase tracking-[0.12em] text-espresso"
            >
              Book an Appointment
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
