import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-28 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-[260px_1fr] gap-10 lg:gap-20 items-start">
        <Image
          src="/avatar.jpg"
          alt="Portrait of Tan Hoang"
          width={260}
          height={348}
          className="w-[200px] md:w-full rounded"
          style={{ height: "auto" }}
        />
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">About me</h2>
          <div className="mt-6 space-y-5 text-lg leading-relaxed max-w-[62ch]">
            <p>
              I&apos;m a software developer at VISSAN in Ho Chi Minh City. Before
              that I studied in Toronto and Waterloo, and my first jobs were in
              Canada, at two banks and at Infosys.
            </p>
            <p className="text-muted">
              I work across the stack, from React interfaces to Node.js and .NET
              APIs, PostgreSQL and Docker deployments. I love the
              intersection of product thinking and engineering craft.
            </p>
            <p className="text-muted">
              My long-term goal is to become a senior enterprise infrastructure
              architect.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
