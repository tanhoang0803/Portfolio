import { SKILL_CATEGORIES } from "@/constants/skills";

export default function Skills() {
  return (
    <section id="skills" className="py-20 lg:py-28 px-4 sm:px-6 bg-surface">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Skills</h2>
        <dl className="mt-10">
          {SKILL_CATEGORIES.map(({ category, skills }) => (
            <div
              key={category}
              className="py-4 border-t border-border grid sm:grid-cols-[200px_1fr] gap-x-10 gap-y-1"
            >
              <dt className="font-bold">{category}</dt>
              <dd className="leading-relaxed text-muted">{skills.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
