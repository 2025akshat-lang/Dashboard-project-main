import type { Alert } from "../config/boardStore";

const COLORS = {
  red: { bg: "#fef2f2", bd: "#fecaca", c: "#b91c1c" },
  amber: { bg: "#fffbeb", bd: "#fde68a", c: "#b45309" },
  blue: { bg: "#eff6ff", bd: "#bfdbfe", c: "#1d4ed8" },
};

/** Coloured list of reminders. Used on Home, in My Board and in the login popup. */
export function AlertRows({ alerts, max }: { alerts: Alert[]; max?: number }) {
  const shown = max ? alerts.slice(0, max) : alerts;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      {shown.map(a => {
        const k = COLORS[a.level];
        return (
          <div key={a.id} style={{ background: k.bg, border: `1px solid ${k.bd}`, color: k.c, borderRadius: 10, padding: "9px 12px", fontFamily: "'Outfit',sans-serif", fontSize: 13, lineHeight: 1.4 }}>
            {a.text}
          </div>
        );
      })}
      {max && alerts.length > max && (
        <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: "#64748b", padding: "2px 4px" }}>
          +{alerts.length - max} aur reminders
        </div>
      )}
    </div>
  );
}

/** Popup shown once per session right after login (top of the screen, under the navbar). */
export default function BoardAlertsPanel({ alerts, onOpen, onClose }: { alerts: Alert[]; onOpen: () => void; onClose: () => void }) {
  return (
    <div role="status" style={{
      position: "fixed", top: 66, right: 12, zIndex: 120, width: "min(380px, calc(100vw - 24px))",
      background: "#fff", border: "1px solid #e2e8f0", borderRadius: 14, padding: 14,
      boxShadow: "0 16px 40px rgba(15,23,42,0.18)", animation: "fadeSlideUp 0.35s ease both",
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
        <div style={{ fontFamily: "'Outfit',sans-serif", fontSize: 15, fontWeight: 700, color: "#0f172a" }}>Aaj ke reminders</div>
        <button onClick={onClose} aria-label="Close" style={{ background: "none", border: "none", fontSize: 16, color: "#64748b", cursor: "pointer" }}>✕</button>
      </div>
      <AlertRows alerts={alerts} max={6} />
      <button onClick={onOpen} style={{ marginTop: 12, width: "100%", background: "#8b5cf6", color: "#fff", border: "none", borderRadius: 10, padding: "10px 14px", fontFamily: "'Outfit',sans-serif", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
        Open My Board
      </button>
    </div>
  );
}
