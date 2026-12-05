"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { Layers, Sparkles, X } from "lucide-react";
import {
  SKILLS_DATA,
  getCategoryMeta,
  type SkillCategoryId,
  type SkillItem,
} from "@/config/skills";
import { EASE_OUT_EXPO } from "@/animations/variants";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";

interface SkillInfoCardProps {
  skill: SkillItem;
  onClose: () => void;
  onSelectSkill: (skill: SkillItem) => void;
  onFilterCategory: (category: SkillCategoryId) => void;
}

/**
 * Clean glassmorphic detail card opened when a user clicks a 3D skill node or 2D skill item.
 */
export function SkillInfoCard({
  skill,
  onClose,
  onSelectSkill,
  onFilterCategory,
}: SkillInfoCardProps) {
  const category = getCategoryMeta(skill.category);
  const relatedSkills = SKILLS_DATA.filter((s) => skill.relatedIds.includes(s.id));

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 12, scale: 0.98 }}
      transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
      role="region"
      aria-label={`${skill.name} details`}
    >
      <GlassCard
        padding="md"
        interactive={false}
        className="border-[#B91C3B]/45 bg-[#110D12]/92 shadow-[0_24px_64px_-16px_rgba(8,8,12,0.95)]"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <span
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-[#08080C] font-mono text-sm font-bold shadow-[0_0_20px_-6px_rgba(255,23,68,0.55)]"
              style={{ color: category.accent, borderColor: `${category.accent}55` }}
            >
              {skill.shortCode}
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                  {skill.name}
                </h3>
                <Badge tone="cyan">{category.label}</Badge>
              </div>
              <p className="mt-0.5 font-mono text-xs text-[#A0A0AA]">{skill.focus}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close technology details"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/12 bg-white/[0.04] text-[#A0A0AA] transition-colors hover:border-[#FF1744]/55 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#DFDFE6] sm:text-base">
          {skill.description}
        </p>

        {/* Render verified skill level ONLY when supplied and verified */}
        {skill.verifiedLevel && (
          <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-[#FF1744]/35 bg-[#B91C3B]/15 px-3 py-1.5 font-mono text-xs text-[#FF647C]">
            <Sparkles className="h-3.5 w-3.5" />
            Verified Level: {skill.verifiedLevel}
          </div>
        )}

        <div className="mt-5 flex flex-col gap-4 border-t border-white/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#6E6A75]">
              Connected Nodes
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {relatedSkills.map((rel) => (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() => onSelectSkill(rel)}
                  className="rounded-lg border border-white/12 bg-[#171018]/80 px-2.5 py-1 font-mono text-xs text-[#DFDFE6] transition-all hover:border-[#FF1744]/55 hover:text-white cursor-pointer"
                >
                  {rel.name}
                </button>
              ))}
            </div>
          </div>

          <Button
            variant="secondary"
            size="sm"
            leftIcon={<Layers className="h-3.5 w-3.5 text-[#FF647C]" />}
            onClick={() => onFilterCategory(skill.category)}
          >
            Isolate {category.label}
          </Button>
        </div>
      </GlassCard>
    </motion.div>
  );
}

