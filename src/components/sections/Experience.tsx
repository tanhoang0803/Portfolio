import Section from "@/components/ui/Section";
import { EXPERIENCE } from "@/constants/experience";

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="space-y-12">
        {EXPERIENCE.map(({ period, role, company, place, summary, highlights }) => (
          <li key={company}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1">
              <h3 className="text-xl font-bold tracking-tight">{company}</h3>
              <p className="text-sm text-muted tabular-nums">{period}</p>
            </div>
            <p className="mt-1 text-sm text-muted">{role}, {place}</p>
            <p className="mt-3 leading-relaxed max-w-[70ch]">{summary}</p>
            {highlights && (
              <dl className="mt-8 grid sm:grid-cols-2 gap-x-8 gap-y-8">
                {highlights.map(({ title, text }) => (
                  <div key={title}>
                    <dt className="font-semibold">{title}</dt>
                    <dd className="mt-1 leading-relaxed text-muted">{text}</dd>
                  </div>
                ))}
              </dl>
            )}
          </li>
        ))}
      </ol>
    </Section>
  );
}
