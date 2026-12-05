"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { NAV_ITEMS, type SectionId } from "@/config/navigation";
import { SITE_CONFIG } from "@/config/site";
import { drawerBackdrop, drawerPanel } from "@/animations/variants";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { scrollToSection } from "@/utils/scroll";
import { cn } from "@/utils/cn";

interface MobileNavProps {
  isOpen: boolean;
  activeSection: SectionId;
  onClose: () => void;
}

/**
 * Responsive slide-over dark-crimson glassmorphic navigation drawer for mobile and tablet.
 */
export function MobileNav({ isOpen, activeSection, onClose }: MobileNavProps) {
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleNavigate = (sectionId: SectionId) => {
    onClose();
    window.setTimeout(() => {
      scrollToSection(sectionId);
    }, 120);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-50 lg:hidden"
        >
          {/* Backdrop */}
          <motion.div
            variants={drawerBackdrop}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={onClose}
            className="fixed inset-0 bg-[#08080C]/80 backdrop-blur-md"
          />

          {/* Slide-over panel */}
          <motion.aside
            variants={drawerPanel}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="glass-panel-elevated fixed inset-y-0 right-0 flex w-full max-w-sm flex-col justify-between p-6 sm:p-8"
          >
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#B91C3B] to-[#FF1744] font-mono text-xs font-bold text-white shadow-[0_0_16px_rgba(255,23,68,0.55)]">
                    &lt;/&gt;
                  </span>
                  <span className="font-display text-sm font-bold tracking-wider text-white">
                    {SITE_CONFIG.brandName}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close navigation menu"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-[#A0A0AA] transition-colors hover:border-[#FF1744]/55 hover:text-white cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-6">
                <Badge tone="cyan" pulse>
                  {SITE_CONFIG.availability}
                </Badge>
              </div>

              <nav aria-label="Mobile sections" className="mt-8 flex flex-col gap-2">
                {NAV_ITEMS.map((item, idx) => {
                  const isActive = activeSection === item.id;
                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.06 + idx * 0.04, duration: 0.35 }}
                      onClick={() => handleNavigate(item.id)}
                      className={cn(
                        "group flex w-full items-center justify-between rounded-xl border px-4 py-3.5 text-left transition-all duration-200 cursor-pointer",
                        isActive
                          ? "border-[#FF1744]/55 bg-[#B91C3B]/20 text-white shadow-[0_0_24px_-8px_rgba(255,23,68,0.55)]"
                          : "border-transparent bg-white/[0.02] text-[#A0A0AA] hover:border-[#B91C3B]/35 hover:bg-white/[0.05] hover:text-white"
                      )}
                    >
                      <div className="flex items-center gap-3.5">
                        <span
                          className={cn(
                            "font-mono text-xs tabular-nums",
                            isActive ? "text-[#FF647C]" : "text-[#6E6A75]"
                          )}
                        >
                          {item.index}
                        </span>
                        <span className="font-display text-base font-semibold tracking-wider">
                          {item.label}
                        </span>
                      </div>
                      <span
                        className={cn(
                          "h-2 w-2 rounded-full transition-all",
                          isActive
                            ? "bg-[#FF1744] shadow-[0_0_10px_#FF1744]"
                            : "bg-white/10 group-hover:bg-[#FF647C]"
                        )}
                      />
                    </motion.button>
                  );
                })}
              </nav>
            </div>

            <div className="border-t border-white/10 pt-6">
              <Button
                variant="primary"
                size="lg"
                className="w-full"
                rightIcon={<ArrowUpRight className="h-4 w-4" />}
                onClick={() => handleNavigate("contact")}
              >
                Start a Conversation
              </Button>
              {SITE_CONFIG.email && (
                <p className="mt-3 text-center font-mono text-xs text-[#A0A0AA]">
                  {SITE_CONFIG.email}
                </p>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
