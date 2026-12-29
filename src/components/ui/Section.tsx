interface SectionProps {
  id: string;
  title: string;
  aside?: React.ReactNode;
  children: React.ReactNode;
}

export default function Section({ id, title, aside, children }: SectionProps) {
  return (
    <section id={id} className="scroll-mt-16 px-4 sm:px-6">
      <div className="page-grid gap-y-8 border-t border-border py-16 lg:py-24">
        <div className="col-rail lg:sticky lg:top-24 lg:self-start">
          <h2 className="text-3xl font-bold leading-tight tracking-tight">{title}</h2>
          {aside && <div className="mt-4 max-w-[36ch]">{aside}</div>}
        </div>
        <div className="col-main">{children}</div>
      </div>
    </section>
  );
}
