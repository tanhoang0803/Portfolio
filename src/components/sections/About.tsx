import LiquidLogo from "@/components/effects/LiquidLogo";
import Section from "@/components/ui/Section";

export default function About() {
  return (
    <Section id="about" title="About me" aside={<LiquidLogo />}>
      <div className="space-y-5 text-lg leading-relaxed max-w-[65ch]">
        <p>
          I&apos;m a software developer at VISSAN in Ho Chi Minh City. Before that I
          studied in Toronto and Waterloo, and my first jobs were in Canada, at two
          banks and at Infosys.
        </p>
        <p>
          I work across the stack, from React interfaces to Node.js and .NET APIs,
          PostgreSQL and Docker deployments. I love the intersection of product
          thinking and engineering craft.
        </p>
        <p>My long-term goal is to become a senior enterprise infrastructure architect.</p>
      </div>
    </Section>
  );
}
