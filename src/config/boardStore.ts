import type { Series } from "../config/boardStore";
import { todayStr } from "../config/boardStore";

const FONT = "'Outfit',sans-serif";
const MONO = "'JetBrains Mono',monospace";
const PURPLE = "#8b5cf6";

const short = (s: string) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
};

/** Bars for the last N days. */
export function DayBars({ data }: { data: { d: string; n: number }[] }) {
  const W = 320, H = 120, padL = 4, padB = 18, padT = 14;
  const max = Math.max(1, ...data.map(x => x.n));
  const bw = (W - padL * 2) / data.length;
  const today = todayStr();
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: "auto", display: "block" }} role="img" aria-label="Activity per day">
      {[0.5, 1].map(f => (
        <line key={f} x1={padL} x2={W - padL} y1={padT + (H - padT - padB) * (1 - f)} y2={padT + (H - padT - padB) * (1 - f)} stroke="#f1f5f9" />
      ))}
      {data.map((x, i) => {
        const h = ((H - padT - padB) * x.n) / max;
        const cx = padL + i * bw + bw / 2;
        return (
          <g key={x.d}>
            <rect x={padL + i * bw + 3} y={H - padB - h} width={bw - 6} height={Math.max(h, x.n ? 2 : 0)} rx={3} fill={x.d === today ? PURPLE : "#c4b5fd"} />
            {x.n > 0 && <text x={cx} y={H - padB - h - 3} textAnchor="middle" fontSize="9" fill="#475569" fontFamily={MONO}>{x.n}</text>}
            <text x={cx} y={H - 5} textAnchor="middle" fontSize="8" fill="#94a3b8" fontFamily={MONO}>{x.d.slice(8)}</text>
          </g>
        );
      })}
    </svg>
  );
}

/** Actual cumulative progress vs planned line to the deadline. */
export function PlanChart({ s }: { s: Series }) {
  const W = 320, H = 150, L = 30, R = 8, T = 10, B = 22;
  const n = s.days.length;
  const top = Math.max(1, s.total);
  const x = (i: number) => (n === 1 ? L + (W - L - R) / 2 : L + (i / (n - 1)) * (W - L - R));
  const y = (v: number) => T + (H - T - B) * (1 - Math.min(v, top) / top);
  const line = (arr: (number | null)[]) =>
    arr.map((v, i) => (v === null ? null : `${x(i).toFixed(1)},${y(v).toFixed(1)}`)).filter(Boolean).join(" ");
  const ti = s.days.indexOf(todayStr());
  const lastActual = s.actual.reduce<number | null>((a, v) => (v === null ? a : v), null);
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: "auto", display: "block" }} role="img" aria-label="Plan versus actual progress">
        {[0, 0.5, 1].map(f => (
          <g key={f}>
            <line x1={L} x2={W - R} y1={y(top * f)} y2={y(top * f)} stroke="#f1f5f9" />
            <text x={L - 4} y={y(top * f) + 3} textAnchor="end" fontSize="8" fill="#94a3b8" fontFamily={MONO}>{Math.round(top * f)}</text>
          </g>
        ))}
        {ti >= 0 && n > 1 && <line x1={x(ti)} x2={x(ti)} y1={T} y2={H - B} stroke="#e2e8f0" strokeDasharray="3 3" />}
        {s.ideal && <polyline points={line(s.ideal)} fill="none" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="5 4" />}
        <polyline points={line(s.actual)} fill="none" stroke={PURPLE} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
        {lastActual !== null && ti >= 0 && <circle cx={x(ti)} cy={y(lastActual)} r="3.5" fill={PURPLE} />}
        <text x={L} y={H - 6} fontSize="8" fill="#94a3b8" fontFamily={MONO}>{short(s.days[0])}</text>
        <text x={W - R} y={H - 6} textAnchor="end" fontSize="8" fill="#94a3b8" fontFamily={MONO}>{short(s.days[n - 1])}</text>
      </svg>
      <div style={{ display: "flex", gap: 14, fontFamily: FONT, fontSize: 11, color: "#64748b", marginTop: 4 }}>
        <span><span style={{ color: PURPLE }}>●</span> Actual</span>
        {s.ideal && <span><span style={{ color: "#94a3b8" }}>┄</span> Plan (deadline tak)</span>}
      </div>
    </div>
  );
}

/** Circular progress. */
export function Ring({ pct, size = 72, color = PURPLE }: { pct: number; size?: number; color?: string }) {
  const r = (size - 10) / 2, c = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`${pct}% complete`}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#f1f5f9" strokeWidth="8" />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth="8" strokeLinecap="round"
        strokeDasharray={`${(Math.min(100, pct) / 100) * c} ${c}`} transform={`rotate(-90 ${size / 2} ${size / 2})`} />
      <text x="50%" y="50%" textAnchor="middle" dominantBaseline="central" fontSize={size / 4.2} fontWeight="700" fill="#0f172a" fontFamily={FONT}>{pct}%</text>
    </svg>
  );
}

/** Horizontal labelled bars. */
export function HBars({ rows }: { rows: { label: string; value: number; max: number; sub?: string; color?: string }[] }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
      {rows.map(r => (
        <div key={r.label}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 8, fontFamily: FONT, fontSize: 13, color: "#334155", marginBottom: 3 }}>
            <span>{r.label}</span>
            <span style={{ fontFamily: MONO, fontSize: 11, color: "#64748b" }}>{r.sub ?? `${r.value}/${r.max}`}</span>
          </div>
          <div style={{ height: 8, background: "#f1f5f9", borderRadius: 4, overflow: "hidden" }}>
            <div style={{ width: `${r.max ? Math.min(100, (r.value / r.max) * 100) : 0}%`, height: "100%", background: r.color || PURPLE, borderRadius: 4 }} />
          </div>
        </div>
      ))}
    </div>
  );
}
