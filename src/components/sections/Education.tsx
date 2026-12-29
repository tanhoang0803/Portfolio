import Section from "@/components/ui/Section";
import { CERTIFICATIONS, EDUCATION } from "@/constants/experience";

export default function Education() {
  return (
    <Section id="education" title="Education">
      <div className="grid sm:grid-cols-2 gap-x-8 gap-y-10">
        <div>
          <h3 className="text-xl font-bold tracking-tight">Degrees</h3>
          <ul className="mt-5 space-y-5">
            {EDUCATION.map(({ title, detail }) => (
              <li key={title}>
                <p className="font-semibold">{title}</p>
                <p className="mt-1 text-sm text-muted">{detail}</p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-xl font-bold tracking-tight">Certifications</h3>
          <ul className="mt-5 space-y-5">
            {CERTIFICATIONS.map(({ title, detail, href }) => (
              <li key={title}>
                <a href={href} target="_blank" rel="noopener noreferrer" className="link">
                  {title}
                </a>
                <p className="mt-1 text-sm text-muted">{detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
