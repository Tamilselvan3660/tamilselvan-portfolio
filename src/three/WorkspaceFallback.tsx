"use client";

import { Cpu, Layers, Sparkles, Terminal } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlowEffect } from "@/components/ui/GlowEffect";
import { Badge } from "@/components/ui/Badge";

interface WorkspaceFallbackProps {
  reason?: "mobile" | "unsupported" | "loading";
}

export function WorkspaceFallback({ reason = "mobile" }: WorkspaceFallbackProps) {
  return (
    <div data-preserve-dark="true" className="relative flex h-full w-full items-center justify-center p-2 sm:p-4">
      <GlowEffect tone="violet" size="md" className="absolute inset-0 m-auto opacity-45" />

      <GlassCard padding="md" className="w-full max-w-lg border-[#B91C3B]/40 bg-[#110D12]/88">
        <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#B91C3B]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF1744]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF647C]" />
            <span className="ml-2 font-mono text-[11px] text-[#A0A0AA]">
              tamilselvan.dev // workspace
            </span>
          </div>
          <Badge tone="cyan" pulse={reason === "loading"}>
            {reason === "loading" ? "BOOTING 3D" : "SPATIAL PREVIEW"}
          </Badge>
        </div>

        <div className="mt-4 rounded-xl border border-white/10 bg-[#08080C]/92 p-4 font-mono text-xs leading-6">
          <p className="text-[#FF647C]">
            import <span className="text-[#FF1744]">{"{ NeuralWorkspace }"}</span> from{" "}
            <span className="text-[#A0A0AA]">&quot;@/core/ai&quot;</span>;
          </p>
          <p className="mt-1 text-[#FF647C]">
            const <span className="text-white">engineer</span> = {"{"}
          </p>
          <p className="pl-4 text-[#A0A0AA]">
            name: <span className="text-white">&quot;Tamilselvan&quot;</span>,
          </p>
          <p className="pl-4 text-[#A0A0AA]">
            stack: <span className="text-[#FF647C]">[&quot;FullStack&quot;, &quot;AI&quot;, &quot;WebGL&quot;]</span>,
          </p>
          <p className="pl-4 text-[#A0A0AA]">
            mission: <span className="text-white">&quot;Turn ambitious ideas into reality&quot;</span>
          </p>
          <p className="text-[#FF647C]">{"}"};</p>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2.5">
          <div className="rounded-xl border border-[#B91C3B]/35 bg-[#171018]/85 p-3">
            <Terminal className="h-4 w-4 text-[#FF647C]" />
            <p className="mt-2 font-mono text-[11px] font-medium text-white">Full Stack</p>
            <p className="text-[10px] text-[#A0A0AA]">Next.js · APIs</p>
          </div>
          <div className="rounded-xl border border-[#FF1744]/35 bg-[#171018]/85 p-3">
            <Cpu className="h-4 w-4 text-[#FF1744]" />
            <p className="mt-2 font-mono text-[11px] font-medium text-white">AI Systems</p>
            <p className="text-[10px] text-[#A0A0AA]">Agents · RAG</p>
          </div>
          <div className="rounded-xl border border-[#FF647C]/35 bg-[#171018]/85 p-3">
            <Layers className="h-4 w-4 text-[#FF647C]" />
            <p className="mt-2 font-mono text-[11px] font-medium text-white">3D Web</p>
            <p className="text-[10px] text-[#A0A0AA]">R3F · Shaders</p>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[11px] text-[#A0A0AA]">
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-[#FF647C]" />
            {reason === "mobile"
              ? "Optimized lightweight mode"
              : reason === "loading"
                ? "Initializing interactive WebGL scene..."
                : "WebGL fallback active"}
          </span>
          <span className="text-[#FF1744]">READY</span>
        </div>
      </GlassCard>
    </div>
  );
}
