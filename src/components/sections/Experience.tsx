import { CERTIFICATIONS, EDUCATION, EXPERIENCE } from "@/constants/experience";

export default function Experience() {
  return (
    <section id="experience" className="py-20 lg:py-28 px-4 sm:px-6 bg-surface">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Experience</h2>

        <ol className="mt-10">
          {EXPERIENCE.map(({ period, role, company, place, summary, highlights }) => (
            <li
              key={company}
              className="py-7 border-t border-border grid md:grid-cols-[200px_1fr] lg:grid-cols-[200px_300px_1fr] gap-x-10 gap-y-2"
            >
              <p className="text-sm text-muted tabular-nums md:pt-1">{period}</p>
              <div>
                <h3 className="text-lg font-bold leading-snug">{company}</h3>
                <p className="text-sm text-muted mt-1">{role}, {place}</p>
              </div>
              <div className="leading-relaxed md:col-start-2 lg:col-start-3">
                <p>{summary}</p>
                {highlights && (
                  <ul className="mt-4 space-y-3 list-disc pl-5 marker:text-accent text-muted">
                    {highlights.map((item) => (
                      <li key={item} className="pl-1">{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>

        <div className="pt-10 border-t border-border grid md:grid-cols-2 gap-10">
          <div>
            <h3 className="text-lg font-bold mb-4">Education</h3>
            <ul className="space-y-4">
              {EDUCATION.map(({ title, detail }) => (
                <li key={title}>
                  <p className="font-medium">{title}</p>
                  <p className="text-sm text-muted">{detail}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">Certifications</h3>
            <ul className="space-y-4">
              {CERTIFICATIONS.map(({ title, detail, href }) => (
                <li key={title}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-accent underline decoration-1 underline-offset-4 hover:decoration-2"
                  >
                    {title}
                  </a>
                  <p className="text-sm text-muted">{detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
