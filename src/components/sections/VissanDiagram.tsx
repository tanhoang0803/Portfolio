import DiagramMotion from "@/components/effects/DiagramMotion";

const LABEL =
  "VISSAN Export data flow. A product spreadsheet and a staff CMS feed the export site, which is published in five languages. Buyers send quote requests from the site, and those arrive in a staff dashboard.";

function Box({ step, x, y, w = 178, title, note, alert }: { step: string; x: number; y: number; w?: number; title: string; note: string; alert?: boolean }) {
  const ink = alert ? "#111827" : "#fff";
  return (
    <g data-step={step}>
      <rect
        x={x}
        y={y}
        width={w}
        height={62}
        fill={alert ? "var(--signal)" : "none"}
        stroke={alert ? "var(--signal)" : "#fff"}
        strokeWidth={1.25}
      />
      <text x={x + 12} y={y + 26} fill={ink} fontSize={15} fontWeight={600}>{title}</text>
      <text x={x + 12} y={y + 46} fill={ink} fontSize={12.5}>{note}</text>
    </g>
  );
}

function Arrow({ step, from, to }: { step: string; from: [number, number]; to: [number, number] }) {
  const [x, y] = to;
  const down = from[0] === x;
  return (
    <g data-step={step}>
      <path
        data-line
        d={`M${from.join(" ")}L${down ? x : x - 6} ${down ? y - 6 : y}`}
        fill="none"
        stroke="rgba(255,255,255,0.7)"
        strokeWidth={1.25}
      />
      <path data-head d={down ? `M${x - 4} ${y - 8}h8L${x} ${y}Z` : `M${x - 8} ${y - 4}v8L${x} ${y}Z`} fill="#fff" />
    </g>
  );
}

export default function VissanDiagram() {
  return (
    <DiagramMotion className="mt-10 rounded bg-blueprint p-5 sm:p-8 text-white">
      <svg
        data-layout="wide"
        viewBox="0 0 816 186"
        className="hidden md:block w-full h-auto"
        role="img"
        aria-label={LABEL}
      >
        <Arrow step="feed" from={[172, 32]} to={[214, 32]} />
        <Arrow step="feed" from={[172, 154]} to={[214, 154]} />
        <Arrow step="ask" from={[405, 93]} to={[447, 93]} />
        <Arrow step="handoff" from={[609, 93]} to={[651, 93]} />
        <Box step="sources" x={1} y={1} w={171} title="Product sheet" note="237 products" />
        <Box step="sources" x={1} y={123} w={171} title="Staff CMS" note="News and promotions" />
        <g data-step="site">
          <rect x={215} y={1} width={190} height={184} fill="#fff" />
          <text x={231} y={34} fill="var(--blueprint)" fontSize={19} fontWeight={700}>Export site</text>
          {["Vietnamese", "English", "Chinese", "Japanese", "Korean"].map((language, i) => (
            <text key={language} x={231} y={64 + i * 24} fill="var(--blueprint)" fontSize={14}>{language}</text>
          ))}
        </g>
        <Box step="quote" x={448} y={62} w={161} title="Quote request" note="From a buyer abroad" alert />
        <Box step="dashboard" x={652} y={62} w={163} title="Staff dashboard" note="Enquiries and orders" />
      </svg>
      <svg
        data-layout="narrow"
        viewBox="0 0 400 348"
        className="md:hidden w-full h-auto"
        role="img"
        aria-label={LABEL}
      >
        <Arrow step="feed" from={[90, 63]} to={[90, 124]} />
        <Arrow step="feed" from={[310, 63]} to={[310, 124]} />
        <Arrow step="ask" from={[90, 213]} to={[90, 284]} />
        <Arrow step="handoff" from={[179, 316]} to={[220, 316]} />
        <text x={102} y={98} fill="#fff" fontSize={12.5}>Live in a minute</text>

        <Box step="sources" x={1} y={1} title="Product sheet" note="237 products" />
        <Box step="sources" x={221} y={1} title="Staff CMS" note="News and promotions" />

        <g data-step="site">
          <rect x={1} y={125} width={398} height={88} fill="#fff" />
          <text x={16} y={157} fill="var(--blueprint)" fontSize={19} fontWeight={700}>Export site</text>
          <text x={16} y={180} fill="var(--blueprint)" fontSize={13}>Vietnamese, English, Chinese,</text>
          <text x={16} y={198} fill="var(--blueprint)" fontSize={13}>Japanese and Korean</text>
        </g>
        <Box step="quote" x={1} y={285} title="Quote request" note="From a buyer abroad" alert />
        <Box step="dashboard" x={221} y={285} title="Staff dashboard" note="Enquiries and orders" />
      </svg>
      <figcaption className="mt-5 text-sm text-white/85">
        How it works: a spreadsheet and a CMS feed the site, and buyers&apos; requests reach staff.
      </figcaption>
    </DiagramMotion>
  );
}
