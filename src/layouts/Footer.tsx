"use client";

import { ArrowUpRight } from "lucide-react";
import { NAV_ITEMS } from "@/config/navigation";
import { SITE_CONFIG } from "@/config/site";
import { scrollToSection } from "@/utils/scroll";
import { Container } from "./Container";

/**
 * Clean, responsive portfolio footer with section navigation and verified profile links.
 */
export function Footer() {
  const verifiedSocials = SITE_CONFIG.socials.filter(
    (social): social is { id: "github" | "linkedin"; label: string; href: string } =>
      Boolean(social.href)
  );

  return (
    <footer className="relative border-t border-[#B91C3B]/20 bg-[#08080C] py-12">
      <Container className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-base font-bold tracking-wider text-white">
            {SITE_CONFIG.brandName}
          </p>
          <p className="mt-1.5 text-sm text-[#A0A0AA]">{SITE_CONFIG.roleTitle}</p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => {
                if (scrollToSection(item.id)) e.preventDefault();
              }}
              className="font-mono text-xs tracking-wider text-[#A0A0AA] transition-colors hover:text-[#FF647C]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-wrap items-center gap-4">
          {verifiedSocials.map((social) => (
            <a
              key={social.id}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#A0A0AA] transition-colors hover:text-white"
            >
              {social.label}
              <ArrowUpRight className="h-3.5 w-3.5 text-[#FF1744]" />
            </a>
          ))}

          {SITE_CONFIG.email && (
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="text-xs font-medium text-[#FF647C] transition-colors hover:text-white"
            >
              {SITE_CONFIG.email}
            </a>
          )}

          {verifiedSocials.length === 0 && !SITE_CONFIG.email && (
            <span className="font-mono text-xs text-[#6E6A75]">
              © {new Date().getFullYear()} {SITE_CONFIG.ownerName}
            </span>
          )}
        </div>
      </Container>
    </footer>
  );
}
