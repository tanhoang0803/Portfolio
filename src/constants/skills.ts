import type { SkillCategory } from "@/types";

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: "Languages",
    skills: ["JavaScript", "TypeScript", "C#", "Python", "SQL", "C"],
  },
  {
    category: "Frontend",
    skills: ["React", "Next.js", "Redux Toolkit", "Vite", "Tailwind CSS", "Bootstrap 5"],
  },
  {
    category: "Backend",
    skills: ["Node.js", "Express", "NestJS", "ASP.NET Core", "WinForms", "REST APIs", "JWT and role-based access"],
  },
  {
    category: "Data",
    skills: ["PostgreSQL", "SQL Server", "Supabase", "Redis", "Firebase", "EF Core", "Crystal Reports"],
  },
  {
    category: "Infrastructure",
    skills: ["Docker", "Nginx", "Linux", "GitHub Actions", "Vercel", "Render", "Railway", "GCP (basic)"],
  },
  {
    category: "Testing",
    skills: ["Jest", "Supertest", "Vitest"],
  },
  {
    category: "Integrations",
    skills: ["OpenAI", "Stripe", "Resend", "Contentful", "Firebase FCM", "OpenWeather"],
  },
];
