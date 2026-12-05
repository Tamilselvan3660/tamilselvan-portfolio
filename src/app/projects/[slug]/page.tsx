import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { PROJECTS_DATA } from "@/config/projects";
import { SITE_CONFIG } from "@/config/site";
import { Container } from "@/layouts/Container";
import { ProjectDetailContent } from "@/components/projects/ProjectDetailContent";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PROJECTS_DATA.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS_DATA.find((item) => item.slug === slug);

  if (!project) {
    return { title: `Project Not Found — ${SITE_CONFIG.ownerName}` };
  }

  return {
    title: `${project.title} — ${SITE_CONFIG.ownerName}`,
    description: project.overview,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = PROJECTS_DATA.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="pb-24 pt-28 sm:pt-32">
      <Container size="narrow">
        <div className="mb-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-full border border-[#B91C3B]/35 bg-[#171018]/75 px-4 py-2 font-mono text-xs tracking-wider text-[#DFDFE6] transition-all hover:border-[#FF1744]/60 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#FF647C]" />
            BACK TO PROJECTS
          </Link>
        </div>

        <ProjectDetailContent project={project} />
      </Container>
    </div>
  );
}

