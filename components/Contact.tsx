"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { contactInfo, socialLinks } from "@/lib/data";
import { InstagramIcon, FacebookIcon, TikTokIcon } from "./SocialIcons";

export default function Contact() {
  return (
    <section id="contact" className="bg-cream-deep py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 md:grid-cols-2 md:px-10">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-copper">
            Get In Touch
          </p>
          <h2 className="mt-4 font-display text-4xl text-espresso md:text-5xl">
            Boon Vibes
          </h2>

          <div className="mt-10 space-y-7">
            <div className="flex items-start gap-4">
              <MapPin
                size={20}
                className="mt-0.5 shrink-0 text-copper"
                strokeWidth={1.5}
              />
              <div>
                <p className="text-sm uppercase tracking-[0.12em] text-espresso">
                  Address
                </p>
                <p className="mt-1 text-ink-soft">{contactInfo.address}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Phone
                size={20}
                className="mt-0.5 shrink-0 text-copper"
                strokeWidth={1.5}
              />
              <div>
                <p className="text-sm uppercase tracking-[0.12em] text-espresso">
                  Phone
                </p>
                <a
                  href={contactInfo.phoneHref}
                  className="mt-1 block text-ink-soft transition hover:text-copper"
                >
                  {contactInfo.phone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Mail
                size={20}
                className="mt-0.5 shrink-0 text-copper"
                strokeWidth={1.5}
              />
              <div>
                <p className="text-sm uppercase tracking-[0.12em] text-espresso">
                  Email
                </p>
                <p className="mt-1 text-ink-soft">{contactInfo.email}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Clock
                size={20}
                className="mt-0.5 shrink-0 text-copper"
                strokeWidth={1.5}
              />
              <div>
                <p className="text-sm uppercase tracking-[0.12em] text-espresso">
                  Opening Hours
                </p>
                <p className="mt-1 text-ink-soft">
                  {contactInfo.hoursWeekday.label}:{" "}
                  {contactInfo.hoursWeekday.value}
                </p>
                <p className="text-ink-soft">
                  {contactInfo.hoursSaturday.label}:{" "}
                  {contactInfo.hoursSaturday.value}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 flex gap-4">
            <a
              href={socialLinks.instagram}
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-copper/50 text-copper transition hover:bg-copper hover:text-cream"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
            <a
              href={socialLinks.facebook}
              aria-label="Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-copper/50 text-copper transition hover:bg-copper hover:text-cream"
            >
              <FacebookIcon className="h-4 w-4" />
            </a>
            <a
              href={socialLinks.tiktok}
              aria-label="TikTok"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-copper/50 text-copper transition hover:bg-copper hover:text-cream"
            >
              <TikTokIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex min-h-[320px] h-[500px] items-center justify-center rounded-2xl border border-blush/70 bg-cream text-sm uppercase tracking-[0.12em] text-ink-soft"
        >
          {/* Replace with a Google Maps embed once the address is confirmed:
              <iframe src={contactInfo.mapsEmbedSrc} className="h-full w-full rounded-2xl" loading="lazy" /> */}
          {/* Google Maps — add embed src in lib/data.ts */}
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3533.294559358966!2d85.38606777385128!3d27.67728947619972!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb1b0060a52605%3A0x76f965516d25525f!2sYaksera%20Solutions%20Pvt.%20Ltd.!5e0!3m2!1sen!2snp!4v1787555005422!5m2!1sen!2snp"
            width="600"
            height="500"
            // style="border:0;"
            // allowfullscreen=""
            loading="lazy"
            // referrerpolicy="strict-origin-when-cross-origin"
          ></iframe>
        </motion.div>
      </div>
    </section>
  );
}
