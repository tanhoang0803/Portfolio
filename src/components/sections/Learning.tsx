"use client";

import { useState, useEffect } from "react";
import { CheckCircle2, Circle } from "lucide-react";
import Section from "@/components/ui/Section";

const INITIAL_FOCUS = [
  { topic: "DSA - JavaScript", done: false },
  { topic: "Claude Code in Action", done: true },
  { topic: "Advanced Web App with React and Redux", done: false },
  { topic: "Databases with PostgreSQL", done: false },
  { topic: "System Design & Enterprise Architecture patterns", done: false },
  { topic: "Advanced TypeScript — generics, decorators, utility types", done: true },
  { topic: "NestJS microservices & event-driven architecture", done: false },
  { topic: "Docker + Kubernetes fundamentals", done: false },
  { topic: "CI/CD pipelines with GitHub Actions", done: true },
  { topic: "OpenAI API — function calling, embeddings, RAG", done: false },
];

type SubLink = { label: string; href: string };
type Resource = { label: string; href?: string; note: string; subLinks?: SubLink[] };

const LEARNING_RESOURCES: Resource[] = [
  {
    label: "My Flash Cards",
    note: "A spaced-repetition site I built to revise with",
    subLinks: [
      { label: "Flash Cards", href: "https://tanhoang0803.github.io/Fash-Cards-for-my-Life/" },
      { label: "Cheat Sheet", href: "https://tanhoang0803.github.io/Fash-Cards-for-my-Life/cheatsheet.html" },
      { label: "Quiz Space", href: "https://interview-quiz-space.vercel.app/" },
    ],
  },
  {
    label: "Codecademy",
    href: "https://www.codecademy.com/profiles/tanhoang8396",
    note: "Interactive courses and career paths",
  },
  {
    label: "Udemy",
    note: "Video courses on system design, cloud and backend",
  },
];

export default function Learning() {
  const [focus, setFocus] = useState(INITIAL_FOCUS);

  useEffect(() => {
    const saved = localStorage.getItem("learning-focus");
    if (saved) {
      const parsed: { topic: string; done: boolean }[] = JSON.parse(saved);
      const savedTopics = new Set(parsed.map((i) => i.topic));
      const newTopics = INITIAL_FOCUS.filter((i) => !savedTopics.has(i.topic));
      const merged = [...parsed, ...newTopics];
      const sorted = [...merged.filter((i) => i.done), ...merged.filter((i) => !i.done)];
      setFocus(sorted);
    }
  }, []);

  function toggle(topic: string) {
    const updated = focus.map((item) =>
      item.topic === topic ? { ...item, done: !item.done } : item
    );
    const sorted = [...updated.filter((i) => i.done), ...updated.filter((i) => !i.done)];
    setFocus(sorted);
    localStorage.setItem("learning-focus", JSON.stringify(sorted));
  }

  return (
    <Section
      id="learning"
      title="What I'm learning"
      aside={
        <p className="leading-relaxed text-muted">
          Every senior engineer was once a junior who kept learning, shipping, and
          asking the hard questions.
        </p>
      }
    >
      <ul className="-mt-2.5 grid sm:grid-cols-2 gap-x-8">
        {focus.map(({ topic, done }) => (
          <li key={topic}>
            <button
              onClick={() => toggle(topic)}
              aria-pressed={done}
              className="flex items-start gap-3 w-full min-h-11 py-2.5 text-left cursor-pointer group"
            >
              {done ? (
                <CheckCircle2 size={18} className="text-accent shrink-0 mt-0.5" aria-hidden="true" />
              ) : (
                <Circle size={18} className="text-muted shrink-0 mt-0.5 group-hover:text-accent transition-colors" aria-hidden="true" />
              )}
              <span className={done ? "text-muted" : ""}>{topic}</span>
            </button>
          </li>
        ))}
      </ul>

      <h3 className="mt-12 text-xl font-bold tracking-tight">Where I study</h3>
      <ul className="mt-5 grid sm:grid-cols-2 gap-x-8 gap-y-8">
        {LEARNING_RESOURCES.map(({ label, href, note, subLinks }) => (
          <li key={label} className={subLinks ? "sm:row-span-2" : undefined}>
            {href ? (
              <a href={href} target="_blank" rel="noopener noreferrer" className="link">
                {label}
              </a>
            ) : (
              <p className="font-semibold">{label}</p>
            )}
            <p className="mt-1 text-muted">{note}</p>
            {subLinks && (
              <div className="mt-2 flex flex-wrap gap-x-6">
                {subLinks.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="link py-2">
                    {s.label}
                  </a>
                ))}
              </div>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
