import Image from "next/image";
import Link from "next/link";
import { navLinks, footerServices, contactInfo, socialLinks } from "@/lib/data";
import { InstagramIcon, FacebookIcon, TikTokIcon } from "./SocialIcons";

export default function Footer() {
  return (
    <footer className="bg-espresso text-cream/80">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <Image
                src="/boon-vibes-logo.jpg"
                alt="Boon Vibes"
                width={44}
                height={44}
                className="rounded-full"
              />
              <span className="font-display text-lg text-cream">Boon Vibes</span>
            </div>
            <p className="mt-4 text-xs uppercase tracking-[0.2em] text-copper">
              Look Good. Feel Good.
            </p>
          </div>

          <div>
            <h3 className="text-sm uppercase tracking-[0.14em] text-cream">
              Navigate
            </h3>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition hover:text-cream">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm uppercase tracking-[0.14em] text-cream">
              Services
            </h3>
            <ul className="mt-5 space-y-3">
              {footerServices.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm uppercase tracking-[0.14em] text-cream">
              Contact
            </h3>
            <ul className="mt-5 space-y-3">
              <li>{contactInfo.address}</li>
              <li>{contactInfo.phone}</li>
              <li>{contactInfo.email}</li>
            </ul>

            <div className="mt-6 flex gap-4">
              <a href={socialLinks.instagram} aria-label="Instagram" className="transition hover:text-cream">
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a href={socialLinks.facebook} aria-label="Facebook" className="transition hover:text-cream">
                <FacebookIcon className="h-4 w-4" />
              </a>
              <a href={socialLinks.tiktok} aria-label="TikTok" className="transition hover:text-cream">
                <TikTokIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-cream/10 pt-8 text-center text-xs text-cream/50">
          © {new Date().getFullYear()} Boon Vibes. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
