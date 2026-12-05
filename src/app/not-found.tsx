import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/layouts/Container";
import { GlassCard } from "@/components/ui/GlassCard";
import { GradientText } from "@/components/ui/GradientText";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-[75dvh] items-center justify-center py-28">
      <Container size="narrow">
        <GlassCard padding="lg" interactive={false} className="text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF647C]">
            ERROR 404 {"//"} ROUTE NOT FOUND
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold text-white sm:text-5xl">
            Signal <GradientText variant="aurora">Lost in Orbit</GradientText>
          </h1>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-[#A0A0AA] sm:text-base">
            The page you requested does not exist or has moved. Return to the main portfolio
            workspace to explore projects, skills, and contact options.
          </p>
          <div className="mt-8 flex justify-center">
            <Link
              href="/"
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#FF647C]/30 bg-gradient-to-r from-[#B91C3B] via-[#E11D48] to-[#FF1744] px-6 text-sm font-medium text-white shadow-[0_8px_28px_-6px_rgba(255,23,68,0.5)] transition-all hover:brightness-110"
            >
              <ArrowLeft className="h-4 w-4" />
              Return to Portfolio
            </Link>
          </div>
        </GlassCard>
      </Container>
    </div>
  );
}

