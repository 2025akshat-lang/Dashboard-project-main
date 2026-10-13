import { useState } from "react";
import { loadBoard, mutate, getAlerts, todayTopics, todayStr } from "./config/boardStore";
import type { Board } from "./config/boardStore";
import { AlertRows } from "./ui/BoardAlerts";

interface Props {
  userName: string;
  onNavigate: (page: string) => void;
  isAdmin: boolean;
}

// Home: greeting + today's reminders/checklist from My Board.
// The big placeholder below is reserved for the upcoming Indian Heritage design.
export default function DashboardHome({ userName, onNavigate }: Props) {
  const [board, setBoard] = useState<Board>(() => loadBoard());
  const alerts = getAlerts(board);
  const govt = board.goals.filter(g => g.cat === "govt");
  const hasToday = govt.some(g => todayTopics(g).length > 0);
  const hasAnything = board.goals.length > 0 || board.assignments.length > 0;

  const toggle = (goalId: string, topicId: string) =>
    setBoard(mutate(b => {
      const t = b.goals.find(g => g.id === goalId)?.topics.find(x => x.id === topicId);
      if (!t) return;
      if (t.doneAt) delete t.doneAt; else t.doneAt = todayStr();
    }));

  const card = { background: "#fff", border: "1px solid #e2e8f0", borderRadius: 14, padding: 16 } as const;

  return (
    <div style={{ minHeight: "100vh", background: "#f8fafc", paddingTop: 58 }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 20px 80px" }}>
        <div style={{ marginBottom: 28 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#8b5cf6", animation: "pulseDot 2s infinite" }} />
            <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: "#64748b", letterSpacing: "0.1em", textTransform: "uppercase" }}>
              Welcome back, {userName}
            </span>
          </div>
        </div>

        {/* Today from My Board */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,320px),1fr))", gap: 16, marginBottom: 28 }}>
          <div style={card}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
              <div style={{ fontFamily: "'Outfit',sans-serif", fontSize: 16, fontWeight: 700, color: "#0f172a" }}>Reminders</div>
              <button onClick={() => onNavigate("myboard")} style={{ background: "none", border: "none", color: "#8b5cf6", fontFamily: "'Outfit',sans-serif", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
                Open My Board
              </button>
            </div>
            {alerts.length > 0 ? <AlertRows alerts={alerts} max={5} /> : (
              <div style={{ fontFamily: "'Outfit',sans-serif", fontSize: 13, color: "#94a3b8", lineHeight: 1.6 }}>
                {hasAnything ? "Sab clear hai. Aaj koi pending reminder nahi 🎉" : "Abhi koi target nahi. My Board me apna pehla target ya assignment add karo."}
              </div>
            )}
          </div>

          <div style={card}>
            <div style={{ fontFamily: "'Outfit',sans-serif", fontSize: 16, fontWeight: 700, color: "#0f172a", marginBottom: 6 }}>Aaj ka checklist</div>
            {!hasToday && (
              <div style={{ fontFamily: "'Outfit',sans-serif", fontSize: 13, color: "#94a3b8", lineHeight: 1.6 }}>
                Aaj ke liye koi topic nahi bacha.
              </div>
            )}
            {govt.map(g => {
              const list = todayTopics(g);
              if (list.length === 0) return null;
              return (
                <div key={g.id} style={{ marginTop: 8 }}>
                  <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: "#64748b", marginBottom: 2 }}>{g.title}</div>
                  {list.map(t => (
                    <div key={t.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "7px 0", borderTop: "1px solid #f1f5f9" }}>
                      <button onClick={() => toggle(g.id, t.id)} aria-label="Toggle"
                        style={{ width: 24, height: 24, flexShrink: 0, borderRadius: 7, cursor: "pointer", fontSize: 14, lineHeight: 1, border: t.doneAt ? "2px solid #8b5cf6" : "2px solid #cbd5e1", background: t.doneAt ? "#8b5cf6" : "#fff", color: "#fff" }}>
                        {t.doneAt ? "✓" : ""}
                      </button>
                      <span style={{ fontFamily: "'Outfit',sans-serif", fontSize: 14, color: t.doneAt ? "#94a3b8" : "#0f172a", textDecoration: t.doneAt ? "line-through" : "none" }}>{t.name}</span>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>

        {/* Placeholder for the Indian Heritage design */}
        <div style={{ border: "2px dashed #cbd5e1", borderRadius: 18, padding: "40px 24px", textAlign: "center", background: "#fff" }}>
          <div style={{ fontFamily: "'Outfit',sans-serif", fontSize: 14, color: "#64748b", lineHeight: 1.7 }}>
            under development
          </div>
        </div>

        <div style={{ marginTop: 48, textAlign: "center", fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: "#cbd5e1", letterSpacing: "0.08em" }}>
          KNOWLEDGE OS · PERSONAL · UNDER DEVELOPMENT
        </div>
      </div>
    </div>
  );
    }
      
