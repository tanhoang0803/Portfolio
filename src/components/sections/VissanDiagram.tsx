function Box({ x, y, title, note, alert }: { x: number; y: number; title: string; note: string; alert?: boolean }) {
  const ink = alert ? "#111827" : "#fff";
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={178}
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

export default function VissanDiagram() {
  return (
    <figure>
      <svg
        viewBox="0 0 400 348"
        className="w-full h-auto"
        role="img"
        aria-label="VISSAN Export data flow. A product spreadsheet and a staff CMS feed the export site, which is published in five languages. Buyers send quote requests from the site, and those arrive in a staff dashboard."
      >
        <defs>
          <marker id="arrow" viewBox="0 0 8 8" refX={7} refY={4} markerWidth={7} markerHeight={7} orient="auto">
            <path d="M0 0L8 4L0 8Z" fill="#fff" />
          </marker>
        </defs>

        <g fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth={1.25}>
          <path d="M90 63V123" markerEnd="url(#arrow)" />
          <path d="M310 63V123" markerEnd="url(#arrow)" />
          <path d="M90 213V283" markerEnd="url(#arrow)" />
          <path d="M179 316H219" markerEnd="url(#arrow)" />
        </g>
        <text x={102} y={98} fill="#fff" fontSize={12.5}>Live in a minute</text>

        <Box x={1} y={1} title="Product sheet" note="237 products" />
        <Box x={221} y={1} title="Staff CMS" note="News and promotions" />

        <rect x={1} y={125} width={398} height={88} fill="#fff" />
        <text x={16} y={157} fill="var(--blueprint)" fontSize={19} fontWeight={700}>Export site</text>
        <text x={16} y={180} fill="var(--blueprint)" fontSize={13}>Vietnamese, English, Chinese,</text>
        <text x={16} y={198} fill="var(--blueprint)" fontSize={13}>Japanese and Korean</text>

        <Box x={1} y={285} title="Quote request" note="From a buyer abroad" alert />
        <Box x={221} y={285} title="Staff dashboard" note="Enquiries and orders" />
      </svg>
      <figcaption className="mt-4 text-sm text-white/85">
        How the export site I built for VISSAN turns a spreadsheet into quote requests.
      </figcaption>
    </figure>
  );
}
