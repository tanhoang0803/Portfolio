interface Job {
  period: string;
  role: string;
  company: string;
  place: string;
  summary: string;
  highlights?: { title: string; text: string }[];
}

export const EXPERIENCE: Job[] = [
  {
    period: "Mar 2026 – present",
    role: "Software Developer",
    company: "VISSAN",
    place: "Ho Chi Minh City, Vietnam",
    summary:
      "I support and maintain the internal C# and SQL Server systems that a national meat producer runs on, and built its export website. I was given that project during probation and became a permanent employee in May 2026.",
    highlights: [
      {
        title: "Export website, Apr – Dec 2026",
        text: "Developed the five-language Next.js site, its staff CMS and the quote-request workflow, now live on the company's domain.",
      },
      {
        title: "Technical documentation",
        text: "Wrote 80 pages of guides for two of these systems, covering how they work and what to improve, so new team members can get up to speed faster.",
      },
      {
        title: "Pig weighing",
        text: "Support the system that takes weights from the weighbridge, grades each intake, calculates prices and prints supplier payment vouchers.",
      },
      {
        title: "Fresh meat and produce",
        text: "Maintain ordering, approval and stock reporting for the sales counters, including Excel exports and data from the company's ERP.",
      },
      {
        title: "Order processing",
        text: "Support the tool that turns supermarket purchase orders, received as PDF and Excel files, into structured orders.",
      },
      {
        title: "Shareholder meetings",
        text: "Support the software that registers shareholders and proxies, records ballots and reports the results.",
      },
    ],
  },
  {
    period: "Apr 2025 – May 2025",
    role: "Cloud IT Support (Probation)",
    company: "CloudOps Solutions Inc.",
    place: "Waterloo, Canada",
    summary:
      "Helped troubleshoot minor cloud issues on GCP, and observed service deployment, IAM configuration and monitoring in a live environment.",
  },
  {
    period: "Sep 2023 – May 2024",
    role: "Software Developer (Fresher)",
    company: "Infosys Limited",
    place: "Waterloo, Canada",
    summary:
      "Designed and delivered an internal pricing platform covering six B2B pricing types (Node.js, Express, PostgreSQL). Learned C# on the job and shipped a Razor Pages application with EF Core and Docker.",
  },
  {
    period: "Jun 2023 – Sep 2023",
    role: "IT Intern",
    company: "Royal Bank of Canada (RBC)",
    place: "Waterloo, Canada",
    summary:
      "Ran manual and regression tests on internal banking apps, documented defects and verified the fixes.",
  },
  {
    period: "Jun 2020 – Sep 2020",
    role: "IT Intern / Data Analyst",
    company: "TD Bank Group",
    place: "Toronto, Canada",
    summary:
      "Validated operations data with SQL and Excel, and scripted repetitive processing in Python.",
  },
];

export const EDUCATION = [
  {
    title: "BSc, Computer Science",
    detail: "Wilfrid Laurier University, Waterloo. Sep 2021 – present",
  },
  {
    title: "BSc, Computer Engineering Technology",
    detail: "Humber College, Toronto. Sep 2018 – May 2021",
  },
] as const;

export const CERTIFICATIONS = [
  {
    title: "Claude Code in Action",
    detail: "Anthropic, Mar 2026",
    href: "https://verify.skilljar.com/c/jz27hu2so6xh",
  },
  {
    title: "GitHub Copilot Skill Path",
    detail: "Codecademy, Mar 2026",
    href: "https://www.codecademy.com/profiles/tanhoang8396/certificates/6690cbb539e84e0a880c119bf0a636f7",
  },
] as const;
