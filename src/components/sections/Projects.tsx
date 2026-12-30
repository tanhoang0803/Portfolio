import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { getProjects } from "@/lib/contentful";
import GlassLens from "@/components/effects/GlassLens";
import Section from "@/components/ui/Section";
import VissanDiagram from "./VissanDiagram";

export default async function Projects() {
  const projects = await getProjects();

  return (
    <Section id="projects" title="Projects">
      <div className="space-y-20">
        {projects.map((project) => (
          <article key={project.id}>
            {project.image && (
              <div className="mb-8">
                <GlassLens>
                  <Image
                    src={project.image.src}
                    alt={project.image.alt}
                    width={1440}
                    height={900}
                    sizes="(min-width: 1024px) 816px, 100vw"
                    className="w-full rounded border border-border"
                    style={{ height: "auto" }}
                  />
                </GlassLens>
              </div>
            )}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h3 className="text-2xl font-bold tracking-tight">{project.title}</h3>
              <div className="flex flex-wrap gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn bg-primary text-white hover:bg-[#1d4ed8]"
                  >
                    Visit the site
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn border border-border hover:bg-surface"
                  >
                    Source code
                  </a>
                )}
              </div>
            </div>
            <p className="mt-4 text-lg leading-relaxed max-w-[65ch]">{project.description}</p>
            <p className="mt-3 text-sm text-muted">{project.techTags.join(", ")}</p>

            {project.notes && (
              <dl className="mt-10 grid sm:grid-cols-2 gap-x-8 gap-y-8">
                {project.notes.map(({ title, text }) => (
                  <div key={title}>
                    <dt className="font-semibold">{title}</dt>
                    <dd className="mt-1 leading-relaxed text-muted">{text}</dd>
                  </div>
                ))}
              </dl>
            )}
            {project.id === "vissan-export" && <VissanDiagram />}
          </article>
        ))}
      </div>
    </Section>
  );
}
