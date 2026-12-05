"use client";

import { useState } from "react";
import {
  SKILL_CATEGORIES,
  SKILLS_DATA,
  type SkillCategoryId,
  type SkillItem,
} from "@/config/skills";
import { Badge } from "@/components/ui/Badge";
import { GlassCard } from "@/components/ui/GlassCard";
import { cn } from "@/utils/cn";

interface Skills2DListProps {
  activeCategory: SkillCategoryId;
  selectedSkillId: string | null;
  onSelectSkill: (skill: SkillItem) => void;
}

/**
 * Accessible, keyboard-navigable 2D skill matrix used on mobile, reduced-motion,
 * WebGL-unsupported environments, or via desktop view toggle.
 */
export function Skills2DList({
  activeCategory,
  selectedSkillId,
  onSelectSkill,
}: Skills2DListProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const visibleCategories =
    activeCategory === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeCategory);

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {visibleCategories.map((category) => {
        const items = SKILLS_DATA.filter((s) => s.category === category.id);
        return (
          <GlassCard key={category.id} padding="md" className="h-full">
            <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3.5">
              <div className="flex items-center gap-2.5">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{
                    backgroundColor: category.accent,
                    boxShadow: `0 0 10px ${category.accent}`,
                  }}
                />
                <h3 className="font-display text-lg font-semibold text-white">
                  {category.label}
                </h3>
              </div>
              <Badge tone="neutral">{items.length}</Badge>
            </div>

            <div className="mt-4 flex flex-col gap-2.5">
              {items.map((skill) => {
                const isSelected = selectedSkillId === skill.id;
                const isHovered = hoveredId === skill.id;

                return (
                  <button
                    key={skill.id}
                    type="button"
                    onMouseEnter={() => setHoveredId(skill.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onFocus={() => setHoveredId(skill.id)}
                    onBlur={() => setHoveredId(null)}
                    onClick={() => onSelectSkill(skill)}
                    aria-pressed={isSelected}
                    className={cn(
                      "group w-full rounded-xl border p-3 text-left transition-all duration-200 cursor-pointer",
                      isSelected
                        ? "border-[#FF1744]/65 bg-[#B91C3B]/20 shadow-[0_0_24px_-8px_rgba(255,23,68,0.55)]"
                        : "border-white/10 bg-[#08080C]/65 hover:border-[#FF1744]/45 hover:bg-[#171018]/85"
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="inline-flex h-7 w-9 items-center justify-center rounded-md border border-white/10 bg-[#110D12] font-mono text-[11px] font-bold"
                          style={{ color: category.accent }}
                        >
                          {skill.shortCode}
                        </span>
                        <span className="font-display text-sm font-semibold text-white">
                          {skill.name}
                        </span>
                      </div>

                      {skill.verifiedLevel ? (
                        <span className="font-mono text-[10px] text-[#FF647C]">
                          {skill.verifiedLevel}
                        </span>
                      ) : (
                        <span className="font-mono text-[10px] text-[#6E6A75] group-hover:text-[#A0A0AA]">
                          Inspect
                        </span>
                      )}
                    </div>

                    {(isHovered || isSelected) && (
                      <p className="mt-2 text-xs leading-relaxed text-[#A0A0AA]">
                        {skill.description}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </GlassCard>
        );
      })}
    </div>
  );
}

