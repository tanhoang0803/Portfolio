import Section from "@/components/ui/Section";
import { SKILL_CATEGORIES } from "@/constants/skills";

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-8">
        {SKILL_CATEGORIES.map(({ category, skills }) => (
          <div key={category}>
            <dt className="font-semibold">{category}</dt>
            <dd className="mt-1 leading-relaxed text-muted">{skills.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
