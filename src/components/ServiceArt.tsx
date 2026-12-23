import { Hammer, Bug, Truck, Droplets, Briefcase } from "lucide-react";
const palette: Record<string, string[]> = {
  Plumbing: ["#e2f1ff", "#1769ad", "#66bdf3"],
  Cleaning: ["#dff7f2", "#087f76", "#55d3bb"],
  Electrical: ["#fff3d7", "#ce720d", "#ffc84d"],
  Painting: ["#f0eaff", "#7344bb", "#b392f2"],
  Carpentry: ["#ffebdc", "#b05421"],
  Moving: ["#e7ecff", "#475fc7"],
  "Pest control": ["#e6f4db", "#48772a"],
  Borehole: ["#dcf6ff", "#007da3"],
};
export function ServiceArt({ name, size = 54 }: { name: string; size?: number }) {
  const [bg, ink, light] = palette[name] ?? ["#e8eef5", "#193556"];
  const Icon =
    (
      { Carpentry: Hammer, Moving: Truck, "Pest control": Bug, Borehole: Droplets } as Record<
        string,
        typeof Hammer
      >
    )[name] ?? Briefcase;
  const art: Record<string, React.ReactNode> = {
    Plumbing: (
      <>
        <path d="M6 13h11v15h15v10H16Q6 38 6 28Z" fill={light} />
        <path d="M5 12h13v5H5zm24 15h5v12h-5z" fill={ink} />
        <path
          d="M41 15a9 9 0 0 1-11 11L18 38a4 4 0 0 1-6-6l12-12A9 9 0 0 1 35 9l-6 6 6 6Z"
          fill={ink}
        />
        <circle cx="15" cy="35" r="1.8" fill="white" />
      </>
    ),
    Cleaning: (
      <>
        <path d="M8 24h25l-3 16H11Z" fill={light} />
        <path
          stroke={ink}
          strokeWidth="3"
          d="M7 24h27M12 23a9 9 0 0 1 18 0M38 6l-9 26"
          fill="none"
        />
        <path fill={ink} d="M25 30h8l6 12H17Z" />
        <path d="m28 34-2 7m5-7 1 7" stroke="white" strokeWidth="1.6" />
        <circle fill="white" cx="13" cy="17" r="4" />
        <circle fill={light} cx="18" cy="9" r="3" />
      </>
    ),
    Electrical: (
      <>
        <path fill={light} d="M17 33c0-5-7-7-7-15a14 14 0 0 1 28 0c0 8-7 10-7 15Z" />
        <path fill={ink} d="m26 8-10 13h7l-2 10 11-14h-8Z" />
        <path stroke={ink} strokeWidth="4" strokeLinecap="round" d="M18 35h12m-10 5h8" />
      </>
    ),
    Painting: (
      <>
        <path d="M33 13h7v10l-17 5v7" fill="none" stroke="#263c58" strokeWidth="3" />
        <rect fill={ink} x="6" y="6" width="29" height="15" rx="4" />
        <path stroke={light} strokeWidth="3" strokeLinecap="round" d="M11 10h19M13 19v6m5-5v3" />
        <rect fill={ink} x="19" y="29" width="8" height="14" rx="3" />
      </>
    ),
  };
  return (
    <span
      aria-hidden
      style={{ width: size, height: size, background: bg, color: ink, borderRadius: size * 0.24 }}
      className="inline-grid shrink-0 place-items-center"
    >
      {art[name] ? (
        <svg viewBox="0 0 48 48" width="88%" height="88%">
          {art[name]}
        </svg>
      ) : (
        <Icon size={size * 0.58} strokeWidth={2.4} />
      )}
    </span>
  );
}
