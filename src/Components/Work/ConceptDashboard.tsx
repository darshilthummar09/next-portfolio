// An original drawing with made-up data. It is not based on any client screen and
// should stay that way: no real layouts, names, locations or figures.
const stats = [
  { label: "Assets online", value: "18 / 20" },
  { label: "Sessions this week", value: "245" },
  { label: "Service due", value: "1" },
];

const usage = [
  { day: "Mon", sessions: 24 },
  { day: "Tue", sessions: 28 },
  { day: "Wed", sessions: 22 },
  { day: "Thu", sessions: 31 },
  { day: "Fri", sessions: 38 },
  { day: "Sat", sessions: 54 },
  { day: "Sun", sessions: 48 },
];

type AssetStatus = "Online" | "Service due" | "Offline";

const assets: { name: string; status: AssetStatus }[] = [
  { name: "Unit 01", status: "Online" },
  { name: "Unit 02", status: "Online" },
  { name: "Unit 03", status: "Service due" },
  { name: "Unit 04", status: "Offline" },
];

const BASELINE = 432;
const PX_PER_SESSION = 3.4;

// Shape differs as well as colour, so status never depends on colour alone.
const StatusMark = ({ status, x, y }: { status: AssetStatus; x: number; y: number }) => {
  if (status === "Service due") {
    return (
      <path d={`M${x} ${y - 7}l7 13h-14z`} fill="var(--primaryColor)" />
    );
  }
  return (
    <circle
      cx={x}
      cy={y}
      r={5}
      fill={status === "Online" ? "var(--text-primary)" : "none"}
      stroke={status === "Online" ? "var(--text-primary)" : "var(--text-muted)"}
      strokeWidth={2}
    />
  );
};

const ConceptDashboard = () => {
  return (
    <figure className="flex min-w-0 flex-col gap-3">
      <div className="overflow-hidden rounded-[14px] border border-[var(--hairline-strong)] bg-[var(--surface)]">
        <div className="flex h-9 items-center gap-3 border-b border-[var(--hairline)] bg-[var(--raised)] px-3">
          <div className="flex gap-1.5" aria-hidden>
            <span className="h-2.5 w-2.5 rounded-full bg-[rgba(239,233,222,0.14)]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[rgba(239,233,222,0.14)]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[rgba(239,233,222,0.14)]" />
          </div>
          <span className="mx-auto truncate font-mono text-[12px] leading-[16px] text-secondary">
            conceptual illustration
          </span>
          <span className="w-[42px]" aria-hidden />
        </div>

        <svg
          viewBox="0 0 800 500"
          role="img"
          aria-label="Illustrative IoT dashboard with fictional data: three summary figures, a bar chart of sessions per day, and a list of four units marked online, service due or offline."
          className="block h-auto w-full bg-[var(--bg-deep)] font-sans"
        >
          {stats.map((stat, i) => {
            const x = 28 + i * 252;
            return (
              <g key={stat.label}>
                <rect x={x} y={28} width={240} height={108} rx={12} fill="var(--surface)" stroke="var(--hairline)" />
                <text x={x + 20} y={62} fontSize={18} fill="var(--text-secondary)">
                  {stat.label}
                </text>
                <text x={x + 20} y={110} fontSize={36} fontWeight={500} fill="var(--text-primary)">
                  {stat.value}
                </text>
              </g>
            );
          })}

          <rect x={28} y={152} width={452} height={320} rx={12} fill="var(--surface)" stroke="var(--hairline)" />
          <text x={48} y={188} fontSize={20} fontWeight={500} fill="var(--text-primary)">
            Sessions per day
          </text>
          <line x1={48} x2={460} y1={BASELINE} y2={BASELINE} stroke="var(--hairline-strong)" />
          {usage.map(({ day, sessions }, i) => {
            const x = 58 + i * 58;
            const top = BASELINE - sessions * PX_PER_SESSION;
            return (
              <g key={day}>
                <path
                  d={`M${x} ${BASELINE}V${top + 4}q0 -4 4 -4h32q4 0 4 4V${BASELINE}z`}
                  fill="var(--primaryColor)"
                />
                <text x={x + 20} y={top - 8} fontSize={16} textAnchor="middle" fill="var(--text-secondary)">
                  {sessions}
                </text>
                <text x={x + 20} y={456} fontSize={16} textAnchor="middle" fill="var(--text-secondary)">
                  {day}
                </text>
              </g>
            );
          })}

          <rect x={496} y={152} width={276} height={320} rx={12} fill="var(--surface)" stroke="var(--hairline)" />
          <text x={516} y={188} fontSize={20} fontWeight={500} fill="var(--text-primary)">
            Assets
          </text>
          {assets.map(({ name, status }, i) => {
            const y = 236 + i * 62;
            return (
              <g key={name}>
                {i > 0 && <line x1={516} x2={752} y1={y - 31} y2={y - 31} stroke="var(--hairline)" />}
                <text x={516} y={y + 6} fontSize={18} fill="var(--text-primary)">
                  {name}
                </text>
                <StatusMark status={status} x={636} y={y} />
                <text x={652} y={y + 6} fontSize={18} fill="var(--text-secondary)">
                  {status}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <figcaption className="text-[13px] leading-[20px] text-secondary">
        Conceptual illustration with fictional data, not a screenshot of the product.
      </figcaption>
    </figure>
  );
};

export default ConceptDashboard;
