"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Menu, Moon, Sun } from "lucide-react";
import { NAV_ITEMS, type SectionId } from "@/config/navigation";
import { SITE_CONFIG } from "@/config/site";
import { useScrollThreshold } from "@/hooks/useScrollThreshold";
import { useTheme } from "@/hooks/useTheme";
import { SPRING_SNAPPY } from "@/animations/variants";
import { Container } from "@/layouts/Container";
import { Button } from "@/components/ui/Button";
import { scrollToSection } from "@/utils/scroll";
import { cn } from "@/utils/cn";
import { MobileNav } from "./MobileNav";

interface NavbarProps {
  activeSection: SectionId;
}

/**
 * Sticky transparent-to-glass navigation bar with Crimson/Neon active pill and mobile drawer trigger.
 */
export function Navbar({ activeSection }: NavbarProps) {
  const isScrolled = useScrollThreshold(24);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
          isScrolled
            ? "glass-nav py-3 shadow-[0_12px_36px_-10px_rgba(8,8,12,0.88)]"
            : "border-b border-transparent bg-transparent py-4 sm:py-5"
        )}
      >
        <Container className="flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link
            href="/#home"
            onClick={(e) => {
              if (scrollToSection("home")) e.preventDefault();
            }}
            className="group flex items-center gap-3 rounded-xl py-1 pr-2 transition-opacity hover:opacity-95"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[#FF647C]/30 bg-gradient-to-br from-[#B91C3B] to-[#FF1744] font-mono text-xs font-bold text-white shadow-[0_0_22px_-4px_rgba(255,23,68,0.65)] transition-transform duration-300 group-hover:scale-105">
              &lt;/&gt;
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-display text-sm font-bold tracking-[0.12em] text-white sm:text-base">
                {SITE_CONFIG.brandName}
              </span>
              <span className="mt-1 hidden font-mono text-[10px] tracking-widest text-[#A0A0AA] sm:block">
                FULL STACK · AI · 3D WEB
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className={cn(
              "hidden items-center gap-1 rounded-full border px-2 py-1.5 transition-all duration-300 lg:flex",
              isScrolled
                ? "border-[#B91C3B]/25 bg-[#110D12]/75"
                : "border-white/10 bg-[#110D12]/50 backdrop-blur-md"
            )}
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    if (scrollToSection(item.id)) e.preventDefault();
                  }}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "group relative rounded-full px-4 py-2 font-mono text-xs font-medium tracking-[0.12em] transition-colors duration-200",
                    isActive ? "text-white" : "text-[#A0A0AA] hover:text-white"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={SPRING_SNAPPY}
                      className="absolute inset-0 rounded-full border border-[#FF1744]/50 bg-gradient-to-r from-[#B91C3B]/35 via-[#FF1744]/20 to-[#FF647C]/15 shadow-[0_0_20px_-6px_rgba(255,23,68,0.65)]"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    {item.label}
                    <span
                      className={cn(
                        "h-1 w-1 rounded-full transition-all duration-200",
                        isActive
                          ? "scale-100 bg-[#FF1744] shadow-[0_0_8px_#FF1744]"
                          : "scale-0 bg-[#FF647C] group-hover:scale-100"
                      )}
                    />
                  </span>
                </a>
              );
            })}
          </nav>

          {/* Desktop Theme Toggle + CTA + Mobile Toggle */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/14 bg-[#171018]/75 text-[#DFDFE6] backdrop-blur-md transition-colors hover:border-[#FF1744]/55 hover:text-white cursor-pointer"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4 text-[#FF647C]" />
              ) : (
                <Moon className="h-4 w-4 text-[#B91C3B]" />
              )}
            </button>

            <Button
              variant="secondary"
              size="sm"
              href="/#contact"
              rightIcon={<ArrowUpRight className="h-3.5 w-3.5 text-[#FF647C]" />}
              className="hidden lg:inline-flex"
            >
              Let&apos;s Talk
            </Button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#B91C3B]/30 bg-[#171018]/75 text-white backdrop-blur-md transition-all hover:border-[#FF1744]/60 hover:bg-[#171018] lg:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </Container>
      </header>

      <MobileNav
        isOpen={mobileOpen}
        activeSection={activeSection}
        onClose={() => setMobileOpen(false)}
      />
    </>
  );
}
