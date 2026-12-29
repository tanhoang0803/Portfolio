import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ThemeProvider from "@/components/layout/ThemeProvider";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin", "vietnamese"],
  axes: ["wdth"],
});

export const metadata: Metadata = {
  title: "Tan Hoang — Full-Stack Engineer",
  description:
    "Junior Full-Stack Engineer building scalable enterprise systems with AI. Aiming to become a Senior Enterprise Infrastructure Architect.",
  keywords: [
    "Full-Stack Engineer",
    "Next.js",
    "TypeScript",
    "React",
    "NestJS",
    "Enterprise Architecture",
    "AI",
    "SaaS",
  ],
  authors: [{ name: "Tan Hoang", url: "https://github.com/tanhoang0803" }],
  metadataBase: new URL("https://tanqhoang-portfolio.vercel.app"),
  openGraph: {
    title: "Tan Hoang — Full-Stack Engineer",
    description:
      "Junior Full-Stack Engineer building scalable enterprise systems with AI.",
    type: "website",
    locale: "en_US",
    url: "https://tanqhoang-portfolio.vercel.app",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tan Hoang — Full-Stack Engineer",
    description:
      "Junior Full-Stack Engineer building scalable enterprise systems with AI.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Tan Hoang",
  url: "https://tanqhoang-portfolio.vercel.app",
  email: "hoangquoctan.1996@gmail.com",
  jobTitle: "Junior Full-Stack Engineer",
  description:
    "Junior Full-Stack Engineer building scalable enterprise systems with AI. Aiming to become a Senior Enterprise Infrastructure Architect.",
  sameAs: [
    "https://github.com/tanhoang0803",
    "https://www.linkedin.com/in/tanqhoang080396/",
    "https://leetcode.com/u/tanhoang0803/",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${archivo.variable} scroll-smooth`} suppressHydrationWarning>
      <body className="antialiased bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider>
          <a href="#hero" className="skip-to-content">
            Skip to content
          </a>
          <Header />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
