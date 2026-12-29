import type { Project } from "@/types";

export const PROJECTS: Project[] = [
  {
    id: "vissan-export",
    title: "VISSAN Export",
    description:
      "The export website for VISSAN, a Vietnamese meat producer founded in 1970. International buyers browse the catalogue in five languages and send quote requests straight to the export team.",
    notes: [
      "All 237 products come from a spreadsheet. Staff edit a cell and the site updates within about a minute, with no redeploy.",
      "The interface runs in Vietnamese, English, Chinese, Japanese and Korean.",
      "Staff manage banners, news, promotions and export pages from an admin CMS I built for them.",
      "Quote requests are saved to a database, and staff follow each one from enquiry to order and invoice.",
    ],
    techTags: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Google Sheets API", "Contentful"],
    liveUrl: "https://export.vissan.com.vn/export",
    image: {
      src: "/projects/vissan-export.jpg",
      alt: "VISSAN export page in English, with buttons to browse the export catalogue and request a quote",
    },
    featured: true,
  },
];
