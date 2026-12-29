import Image from "next/image";
import { getProjects } from "@/lib/contentful";
import type { Project } from "@/types";

function ProjectLinks({ project }: { project: Project }) {
  const links = [
    { href: project.liveUrl, label: "Visit the site" },
    { href: project.githubUrl, label: "Source code" },
  ].filter((l) => l.href);

  return (
    <div className="flex gap-6">
      {links.map(({ href, label }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${label}: ${project.title}`}
          className="py-2.5 font-semibold text-accent underline decoration-1 underline-offset-4 hover:decoration-2"
        >
          {label}
        </a>
      ))}
    </div>
  );
}

export default async function Projects() {
  const projects = await getProjects();
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-20 lg:py-28 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Projects</h2>

        {featured.map((project) => (
          <article key={project.id} className="mt-10">
            <div className="grid lg:grid-cols-[3fr_2fr] gap-x-16 gap-y-8 items-center">
              {project.image && (
                <Image
                  src={project.image.src}
                  alt={project.image.alt}
                  width={1440}
                  height={900}
                  sizes="(min-width: 1024px) 660px, 100vw"
                  className="w-full rounded border border-border"
                  style={{ height: "auto" }}
                />
              )}
              <div>
                <h3 className="text-2xl font-bold leading-tight">{project.title}</h3>
                <p className="mt-3 text-lg leading-relaxed text-muted">{project.description}</p>
                <p className="mt-4 text-sm leading-relaxed text-muted">{project.techTags.join(", ")}</p>
                <div className="mt-3">
                  <ProjectLinks project={project} />
                </div>
              </div>
            </div>
            <ul className="mt-10 pt-8 border-t border-border grid md:grid-cols-2 gap-x-16 gap-y-5">
              {project.notes?.map((note) => (
                <li key={note} className="leading-relaxed">{note}</li>
              ))}
            </ul>
          </article>
        ))}

        {others.length > 0 && (
        <div className="mt-12 pt-8 border-t border-border grid md:grid-cols-2 gap-x-16 gap-y-12">
          {others.map((project) => (
            <article key={project.id}>
              <h3 className="text-lg font-bold">{project.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{project.description}</p>
              <p className="mt-3 text-sm text-muted">{project.techTags.join(", ")}</p>
              <div className="mt-2">
                <ProjectLinks project={project} />
              </div>
            </article>
          ))}
        </div>
        )}
      </div>
    </section>
  );
}
