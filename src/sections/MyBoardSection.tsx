import { useState } from "react";
import type { CSSProperties } from "react";
import {
  loadBoard, mutate, uid, todayStr, daysBetween, goalProgress, goalPace, todayTopics,
  metricCurrent, getAlerts, getStreak, getWeekActivity, daysLeftToDelete, KEEP_DAYS,
} from "../config/boardStore";
import type { Board, Goal, GoalCat, Verdict } from "../config/boardStore";
import { AlertRows } from "../ui/BoardAlerts";

type Tab = "today" | "govt" | "bed" | "assign";
type Act = (fn: (b: Board) => void) => void;

const FONT = "'Outfit',sans-serif";
const MONO = "'JetBrains Mono',monospace";
const ACCENT = "#8b5cf6";

const card: CSSProperties = { background: "#fff", border: "1px solid #e2e8f0", borderRadius: 14, padding: 16 };
const input: CSSProperties = { width: "100%", background: "#fff", border: "1px solid #e2e8f0", borderRadius: 10, padding: "10px 12px", fontSize: 14, fontFamily: FONT, color: "#0f172a", outline: "none", boxSizing: "border-box" };
const lbl: CSSProperties = { display: "block", fontFamily: FONT, fontSize: 12, color: "#64748b", margin: "0 0 4px" };
const btn = (bg: string, color: string): CSSProperties => ({ background: bg, color, border: "none", borderRadius: 8, padding: "9px 16px", fontFamily: FONT, fontSize: 13, fontWeight: 600, cursor: "pointer" });
const smallBtn: CSSProperties = { background: "#f1f5f9", color: "#475569", border: "none", borderRadius: 7, padding: "5px 9px", fontFamily: FONT, fontSize: 12, cursor: "pointer" };
const chip = (bg: string, color: string): CSSProperties => ({ background: bg, color, borderRadius: 6, padding: "3px 8px", fontFamily: MONO, fontSize: 10, whiteSpace: "nowrap" });

const VERDICT: Record<Verdict, { c: string; bg: string }> = {
  done: { c: "#047857", bg: "#d1fae5" },
  good: { c: "#047857", bg: "#d1fae5" },
  slow: { c: "#b45309", bg: "#fef3c7" },
  behind: { c: "#b91c1c", bg: "#fee2e2" },
  none: { c: "#475569", bg: "#f1f5f9" },
};

const fmt = (s: string) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
};

const checkbox = (on: boolean): CSSProperties => ({
  width: 24, height: 24, flexShrink: 0, borderRadius: 7, cursor: "pointer", fontSize: 14, lineHeight: 1,
  border: on ? `2px solid ${ACCENT}` : "2px solid #cbd5e1", background: on ? ACCENT : "#fff", color: "#fff",
});

function Bar({ pct, color = ACCENT }: { pct: number; color?: string }) {
  return (
    <div style={{ height: 8, background: "#f1f5f9", borderRadius: 4, overflow: "hidden" }}>
      <div style={{ width: `${Math.min(100, pct)}%`, height: "100%", background: color, borderRadius: 4, transition: "width 0.3s" }} />
    </div>
  );
}

// ─── actions shared by several tabs ───────────────────────────────────────────
const toggleTopic = (act: Act, goalId: string, topicId: string) => act(b => {
  const t = b.goals.find(g => g.id === goalId)?.topics.find(x => x.id === topicId);
  if (!t) return;
  if (t.doneAt) delete t.doneAt; else t.doneAt = todayStr();
});

const adjustMetric = (act: Act, goalId: string, metricId: string, delta: number) => act(b => {
  const m = b.goals.find(g => g.id === goalId)?.metrics.find(x => x.id === metricId);
  if (!m) return;
  if (delta < 0 && metricCurrent(m) <= 0) return;
  const today = todayStr();
  const e = m.log.find(x => x.d === today);
  if (e) { e.n += delta; if (e.n === 0) m.log = m.log.filter(x => x !== e); }
  else m.log.push({ d: today, n: delta });
});

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function MyBoardSection({ onBack }: { onBack: () => void; isAdmin?: boolean }) {
  const [board, setBoard] = useState<Board>(() => loadBoard());
  const [tab, setTab] = useState<Tab>("today");
  const act: Act = fn => setBoard(mutate(fn));

  const tabs: { id: Tab; label: string }[] = [
    { id: "today", label: "Today" },
    { id: "govt", label: "Govt Prep" },
    { id: "bed", label: "B.Ed" },
    { id: "assign", label: "Assignments" },
  ];

  return (
    <div style={{ minHeight: "100vh", paddingTop: 58 }}>
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "32px 16px 80px" }}>
        <button onClick={onBack} style={{ background: "none", border: "none", color: "#475569", fontFamily: MONO, fontSize: 11, cursor: "pointer", marginBottom: 20 }}>
          ← Back to Dashboard
        </button>
        <h1 style={{ fontFamily: "'Fraunces',serif", fontSize: "clamp(28px,5vw,42px)", fontWeight: 800, color: "#0f172a", margin: "0 0 6px", lineHeight: 1.1 }}>My Board</h1>
        <p style={{ fontFamily: FONT, fontSize: 14, color: "#64748b", margin: "0 0 20px" }}>
          Targets set karo, roz progress add karo — analysis apne aap banta rahega.
        </p>

        <div style={{ display: "flex", gap: 6, overflowX: "auto", paddingBottom: 4, marginBottom: 20 }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              style={{ fontFamily: MONO, fontSize: 11, padding: "8px 14px", borderRadius: 8, border: "none", cursor: "pointer", whiteSpace: "nowrap", background: tab === t.id ? ACCENT : "#f1f5f9", color: tab === t.id ? "#fff" : "#64748b" }}>
              {t.label}
            </button>
          ))}
        </div>

        {tab === "today" && <TodayTab board={board} act={act} />}
        {tab === "govt" && <GoalsTab cat="govt" board={board} act={act} />}
        {tab === "bed" && <GoalsTab cat="bed" board={board} act={act} />}
        {tab === "assign" && <AssignTab board={board} act={act} />}

        <p style={{ fontFamily: MONO, fontSize: 10, color: "#94a3b8", marginTop: 32, lineHeight: 1.6 }}>
          Completed items {KEEP_DAYS} din tak dikhte hain, phir auto-delete ho jaate hain (completed target ko 📌 Keep karke bacha sakte ho).
          Data sirf is browser me save hota hai.
        </p>
      </div>
    </div>
  );
}

// ─── Today ────────────────────────────────────────────────────────────────────
function TodayTab({ board, act }: { board: Board; act: Act }) {
  const alerts = getAlerts(board);
  const govt = board.goals.filter(g => g.cat === "govt");
  const bed = board.goals.filter(g => g.cat === "bed" && !g.completedAt);
  const stat = (v: string, l: string) => (
    <div style={{ ...card, flex: "1 1 120px", padding: "12px 14px" }}>
      <div style={{ fontFamily: "'Fraunces',serif", fontSize: 22, fontWeight: 700, color: "#0f172a" }}>{v}</div>
      <div style={{ fontFamily: FONT, fontSize: 12, color: "#64748b" }}>{l}</div>
    </div>
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        {stat(`🔥 ${getStreak(board)}`, "din ki streak")}
        {stat(String(getWeekActivity(board)), "kaam pichle 7 din")}
        {stat(String(board.goals.filter(g => !g.completedAt).length), "active targets")}
      </div>

      {alerts.length > 0 && (
        <div style={card}>
          <div style={{ fontFamily: FONT, fontSize: 15, fontWeight: 700, marginBottom: 10 }}>Reminders</div>
          <AlertRows alerts={alerts} />
        </div>
      )}

      <div style={card}>
        <div style={{ fontFamily: FONT, fontSize: 15, fontWeight: 700, marginBottom: 6 }}>Aaj ka checklist</div>
        {govt.every(g => todayTopics(g).length === 0) && (
          <div style={{ fontFamily: FONT, fontSize: 13, color: "#94a3b8", padding: "8px 0" }}>
            Abhi koi topic nahi. “Govt Prep” tab me target aur topics add karo.
          </div>
        )}
        {govt.map(g => {
          const list = todayTopics(g);
          if (list.length === 0) return null;
          return (
            <div key={g.id} style={{ marginTop: 10 }}>
              <div style={{ fontFamily: MONO, fontSize: 10, color: "#64748b", marginBottom: 4 }}>{g.title}</div>
              {list.map(t => (
                <div key={t.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderTop: "1px solid #f1f5f9" }}>
                  <button onClick={() => toggleTopic(act, g.id, t.id)} style={checkbox(!!t.doneAt)} aria-label="Toggle">{t.doneAt ? "✓" : ""}</button>
                  <span style={{ flex: 1, fontFamily: FONT, fontSize: 14, color: t.doneAt ? "#94a3b8" : "#0f172a", textDecoration: t.doneAt ? "line-through" : "none" }}>{t.name}</span>
                  <span style={chip("#f1f5f9", "#64748b")}>{t.group}</span>
                </div>
              ))}
            </div>
          );
        })}
      </div>

      {bed.length > 0 && (
        <div style={card}>
          <div style={{ fontFamily: FONT, fontSize: 15, fontWeight: 700, marginBottom: 6 }}>B.Ed — quick count</div>
          {bed.map(g => (
            <div key={g.id} style={{ marginTop: 8 }}>
              <div style={{ fontFamily: MONO, fontSize: 10, color: "#64748b", marginBottom: 4 }}>{g.title}</div>
              {g.metrics.map(m => <MetricRow key={m.id} g={g} m={m} act={act} />)}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Govt / B.Ed targets ──────────────────────────────────────────────────────
function GoalsTab({ cat, board, act }: { cat: GoalCat; board: Board; act: Act }) {
  const [adding, setAdding] = useState(false);
  const goals = board.goals.filter(g => g.cat === cat);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div>
        <button onClick={() => setAdding(v => !v)} style={btn(adding ? "#f1f5f9" : ACCENT, adding ? "#64748b" : "#fff")}>
          {adding ? "✕ Cancel" : cat === "govt" ? "+ New Govt Target" : "+ New B.Ed Target"}
        </button>
      </div>
      {adding && <GoalForm cat={cat} act={act} onDone={() => setAdding(false)} />}
      {goals.length === 0 && !adding && (
        <div style={{ ...card, textAlign: "center", color: "#94a3b8", fontFamily: FONT, fontSize: 14, borderStyle: "dashed" }}>
          Abhi koi target nahi. Upar “+ New” se shuru karo.
        </div>
      )}
      {goals.map(g => <GoalCard key={g.id} g={g} act={act} />)}
    </div>
  );
}

const BED_DEFAULT = "Lesson plans delivered: 20\nLesson plans discussed: 20\nLesson plans supervised: 10";

function GoalForm({ cat, act, onDone }: { cat: GoalCat; act: Act; onDone: () => void }) {
  const [title, setTitle] = useState(cat === "bed" ? "B.Ed Practice Teaching" : "");
  const [deadline, setDeadline] = useState("");
  const [perDay, setPerDay] = useState("3");
  const [group, setGroup] = useState("");
  const [lines, setLines] = useState(cat === "bed" ? BED_DEFAULT : "");

  function save() {
    if (!title.trim()) { alert("Target ka naam likho."); return; }
    const rows = lines.split("\n").map(x => x.trim()).filter(Boolean);
    const goal: Goal = {
      id: uid(), cat, title: title.trim(), deadline, createdAt: todayStr(),
      dailyTarget: Math.max(1, parseInt(perDay) || 1), topics: [], metrics: [],
    };
    if (cat === "govt") {
      goal.topics = rows.map(name => ({ id: uid(), name, group: group.trim() || "General" }));
    } else {
      for (const r of rows) {
        const i = r.lastIndexOf(":");
        const target = i > 0 ? parseInt(r.slice(i + 1)) : NaN;
        if (i > 0 && target > 0) goal.metrics.push({ id: uid(), label: r.slice(0, i).trim(), target, log: [] });
      }
      if (goal.metrics.length === 0) { alert("Har line aise likho:  Naam: number   (jaise  Lesson plans delivered: 20)"); return; }
    }
    act(b => { b.goals.unshift(goal); });
    onDone();
  }

  return (
    <div style={{ ...card, display: "flex", flexDirection: "column", gap: 12 }}>
      <div><label style={lbl}>Target name</label>
        <input style={input} value={title} onChange={e => setTitle(e.target.value)} placeholder={cat === "govt" ? "e.g. SSC CGL 2026" : "e.g. B.Ed Practice Teaching"} /></div>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        <div style={{ flex: "1 1 150px" }}><label style={lbl}>Deadline (optional)</label>
          <input style={input} type="date" value={deadline} onChange={e => setDeadline(e.target.value)} /></div>
        {cat === "govt" && (
          <div style={{ flex: "1 1 150px" }}><label style={lbl}>Topics per day</label>
            <input style={input} type="number" min={1} value={perDay} onChange={e => setPerDay(e.target.value)} /></div>
        )}
      </div>
      {cat === "govt" && (
        <div><label style={lbl}>Subject / group (e.g. History)</label>
          <input style={input} value={group} onChange={e => setGroup(e.target.value)} placeholder="General" /></div>
      )}
      <div>
        <label style={lbl}>{cat === "govt" ? "Topics — ek line me ek topic" : "Counters — ek line me “Naam: target”"}</label>
        <textarea style={{ ...input, minHeight: 110, resize: "vertical" }} value={lines} onChange={e => setLines(e.target.value)}
          placeholder={cat === "govt" ? "Mughal Empire\nMauryan Empire\nIndus Valley" : BED_DEFAULT} />
      </div>
      <div><button onClick={save} style={btn(ACCENT, "#fff")}>Save target</button></div>
    </div>
  );
}

function MetricRow({ g, m, act, editable }: { g: Goal; m: Goal["metrics"][number]; act: Act; editable?: boolean }) {
  const cur = metricCurrent(m);
  const pc = Math.round((Math.min(cur, m.target) / m.target) * 100);
  const full = cur >= m.target;
  return (
    <div style={{ padding: "8px 0", borderTop: "1px solid #f1f5f9" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6, flexWrap: "wrap" }}>
        <span style={{ flex: "1 1 140px", fontFamily: FONT, fontSize: 14, color: "#0f172a" }}>{m.label}</span>
        <span style={{ fontFamily: MONO, fontSize: 12, color: full ? "#047857" : "#475569" }}>{cur} / {m.target}</span>
        <button style={smallBtn} onClick={() => adjustMetric(act, g.id, m.id, -1)} aria-label="Minus one">−1</button>
        <button style={{ ...smallBtn, background: ACCENT, color: "#fff" }} onClick={() => adjustMetric(act, g.id, m.id, 1)} aria-label="Plus one">+1</button>
        {editable && (
          <>
            <button style={smallBtn} aria-label="Edit target" onClick={() => {
              const v = parseInt(prompt(`"${m.label}" ka naya target:`, String(m.target)) || "");
              if (v > 0) act(b => { const x = b.goals.find(y => y.id === g.id)?.metrics.find(y => y.id === m.id); if (x) x.target = v; });
            }}>✎</button>
            <button style={{ ...smallBtn, color: "#dc2626" }} aria-label="Delete counter" onClick={() => {
              if (confirm(`Delete "${m.label}"?`)) act(b => { const gg = b.goals.find(y => y.id === g.id); if (gg) gg.metrics = gg.metrics.filter(y => y.id !== m.id); });
            }}>✕</button>
          </>
        )}
      </div>
      <Bar pct={pc} color={full ? "#10b981" : ACCENT} />
    </div>
  );
}

function GoalCard({ g, act }: { g: Goal; act: Act }) {
  const [arrange, setArrange] = useState(false);
  const [adding, setAdding] = useState(false);
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});
  const [grp, setGrp] = useState("");
  const [lines, setLines] = useState("");
  const [mLabel, setMLabel] = useState("");
  const [mTarget, setMTarget] = useState("10");

  const p = goalProgress(g);
  const pace = goalPace(g);
  const v = VERDICT[pace.verdict];
  const todayIds = new Set(todayTopics(g).map(t => t.id));
  const groups = Array.from(new Set(g.topics.map(t => t.group)));

  const edit = (fn: (goal: Goal) => void) => act(b => { const x = b.goals.find(y => y.id === g.id); if (x) fn(x); });

  const move = (id: string, dir: -1 | 1) => edit(goal => {
    const arr = goal.topics;
    const i = arr.findIndex(t => t.id === id);
    if (i < 0) return;
    let j = i + dir;
    while (j >= 0 && j < arr.length && arr[j].group !== arr[i].group) j += dir;
    if (j < 0 || j >= arr.length) return;
    [arr[i], arr[j]] = [arr[j], arr[i]];
  });

  function addTopics() {
    const rows = lines.split("\n").map(x => x.trim()).filter(Boolean);
    if (rows.length === 0) return;
    edit(goal => { rows.forEach(name => goal.topics.push({ id: uid(), name, group: grp.trim() || "General" })); });
    setLines(""); setAdding(false);
  }

  function addMetric() {
    const target = parseInt(mTarget);
    if (!mLabel.trim() || !(target > 0)) return;
    edit(goal => { goal.metrics.push({ id: uid(), label: mLabel.trim(), target, log: [] }); });
    setMLabel(""); setMTarget("10"); setAdding(false);
  }

  return (
    <div style={card}>
      <div style={{ display: "flex", alignItems: "flex-start", gap: 10, flexWrap: "wrap", marginBottom: 10 }}>
        <div style={{ flex: "1 1 180px" }}>
          <div style={{ fontFamily: FONT, fontSize: 17, fontWeight: 700, color: "#0f172a" }}>{g.title}</div>
          <div style={{ fontFamily: MONO, fontSize: 10, color: "#64748b", marginTop: 3 }}>
            {g.deadline ? `Deadline ${fmt(g.deadline)}` : "No deadline"}{g.cat === "govt" ? ` · ${g.dailyTarget}/day` : ""}
          </div>
        </div>
        <span style={chip(v.bg, v.c)}>{pace.label}</span>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
        <div style={{ flex: 1 }}><Bar pct={p.pct} color={pace.verdict === "behind" ? "#ef4444" : pace.verdict === "slow" ? "#f59e0b" : ACCENT} /></div>
        <span style={{ fontFamily: MONO, fontSize: 11, color: "#475569" }}>{p.pct}%</span>
      </div>
      <div style={{ fontFamily: FONT, fontSize: 13, color: "#475569", marginBottom: 12, lineHeight: 1.5 }}>{pace.text}</div>

      {g.completedAt && (
        <div style={{ background: "#ecfdf5", border: "1px solid #a7f3d0", borderRadius: 10, padding: "9px 12px", marginBottom: 12, display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          <span style={{ flex: 1, fontFamily: FONT, fontSize: 13, color: "#047857" }}>
            ✅ Complete · {g.keep ? "📌 Kept — kabhi delete nahi hoga" : `🗑 ${daysLeftToDelete(g.completedAt)} din me auto-delete`}
          </span>
          <button style={smallBtn} onClick={() => edit(goal => { goal.keep = !goal.keep; })}>{g.keep ? "Unkeep" : "📌 Keep"}</button>
        </div>
      )}

      {/* body */}
      {g.cat === "govt" ? (
        <>
          {groups.map(name => {
            const items = g.topics.filter(t => t.group === name);
            const done = items.filter(t => t.doneAt).length;
            const shut = collapsed[name];
            return (
              <div key={name} style={{ marginBottom: 6 }}>
                <button onClick={() => setCollapsed(c => ({ ...c, [name]: !c[name] }))}
                  style={{ width: "100%", display: "flex", alignItems: "center", gap: 8, background: "#f8fafc", border: "none", borderRadius: 8, padding: "8px 10px", cursor: "pointer", textAlign: "left" }}>
                  <span style={{ fontSize: 11, color: "#64748b" }}>{shut ? "▶" : "▼"}</span>
                  <span style={{ flex: 1, fontFamily: FONT, fontSize: 14, fontWeight: 600, color: "#334155" }}>{name}</span>
                  <span style={{ fontFamily: MONO, fontSize: 11, color: "#64748b" }}>{done}/{items.length}</span>
                </button>
                {!shut && items.map(t => (
                  <div key={t.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 4px", borderTop: "1px solid #f1f5f9" }}>
                    <button onClick={() => toggleTopic(act, g.id, t.id)} style={checkbox(!!t.doneAt)} aria-label="Toggle">{t.doneAt ? "✓" : ""}</button>
                    <span style={{ flex: 1, fontFamily: FONT, fontSize: 14, color: t.doneAt ? "#94a3b8" : "#0f172a", textDecoration: t.doneAt ? "line-through" : "none" }}>{t.name}</span>
                    {todayIds.has(t.id) && !t.doneAt && <span style={chip("#ede9fe", "#6d28d9")}>Aaj</span>}
                    {arrange && (
                      <>
                        <button style={smallBtn} onClick={() => move(t.id, -1)} aria-label="Move up">▲</button>
                        <button style={smallBtn} onClick={() => move(t.id, 1)} aria-label="Move down">▼</button>
                        <button style={{ ...smallBtn, color: "#dc2626" }} aria-label="Delete topic"
                          onClick={() => edit(goal => { goal.topics = goal.topics.filter(x => x.id !== t.id); })}>✕</button>
                      </>
                    )}
                  </div>
                ))}
              </div>
            );
          })}
          {adding && (
            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 10 }}>
              <input style={input} list={`grp-${g.id}`} value={grp} onChange={e => setGrp(e.target.value)} placeholder="Subject / group (e.g. Polity)" />
              <datalist id={`grp-${g.id}`}>{groups.map(x => <option key={x} value={x} />)}</datalist>
              <textarea style={{ ...input, minHeight: 80, resize: "vertical" }} value={lines} onChange={e => setLines(e.target.value)} placeholder="Ek line me ek topic" />
              <div><button style={btn(ACCENT, "#fff")} onClick={addTopics}>Add topics</button></div>
            </div>
          )}
        </>
      ) : (
        <>
          {g.metrics.map(m => <MetricRow key={m.id} g={g} m={m} act={act} editable />)}
          {adding && (
            <div style={{ display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap" }}>
              <input style={{ ...input, flex: "2 1 160px", width: "auto" }} value={mLabel} onChange={e => setMLabel(e.target.value)} placeholder="Counter name" />
              <input style={{ ...input, flex: "1 1 80px", width: "auto" }} type="number" min={1} value={mTarget} onChange={e => setMTarget(e.target.value)} />
              <button style={btn(ACCENT, "#fff")} onClick={addMetric}>Add</button>
            </div>
          )}
        </>
      )}

      <div style={{ display: "flex", gap: 8, marginTop: 14, flexWrap: "wrap" }}>
        <button style={smallBtn} onClick={() => setAdding(a => !a)}>{adding ? "Close" : g.cat === "govt" ? "+ Topics" : "+ Counter"}</button>
        {g.cat === "govt" && <button style={{ ...smallBtn, background: arrange ? "#ede9fe" : "#f1f5f9", color: arrange ? "#6d28d9" : "#475569" }} onClick={() => setArrange(a => !a)}>{arrange ? "Done arranging" : "↕ Arrange"}</button>}
        <button style={{ ...smallBtn, color: "#dc2626", marginLeft: "auto" }}
          onClick={() => { if (confirm(`Delete target "${g.title}"?`)) act(b => { b.goals = b.goals.filter(x => x.id !== g.id); }); }}>🗑 Delete</button>
      </div>
    </div>
  );
}

// ─── Assignments ──────────────────────────────────────────────────────────────
function AssignTab({ board, act }: { board: Board; act: Act }) {
  const [adding, setAdding] = useState(false);
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [due, setDue] = useState("");
  const [note, setNote] = useState("");
  const today = todayStr();

  const list = [...board.assignments].sort((a, b) => {
    if (!!a.doneAt !== !!b.doneAt) return a.doneAt ? 1 : -1;
    return (a.due || "9999").localeCompare(b.due || "9999");
  });

  function save() {
    if (!title.trim() || !due) { alert("Naam aur due date dono daalo."); return; }
    act(b => { b.assignments.push({ id: uid(), title: title.trim(), subject: subject.trim(), due, note: note.trim(), createdAt: today }); });
    setTitle(""); setSubject(""); setDue(""); setNote(""); setAdding(false);
  }

  const dueChip = (d: string) => {
    const diff = daysBetween(today, d);
    if (diff < 0) return chip("#fee2e2", "#b91c1c");
    if (diff <= 3) return chip("#fef3c7", "#b45309");
    return chip("#f1f5f9", "#64748b");
  };
  const dueText = (d: string) => {
    const diff = daysBetween(today, d);
    if (diff < 0) return `${-diff} din overdue`;
    if (diff === 0) return "Aaj due";
    if (diff === 1) return "Kal due";
    return `${fmt(d)} · ${diff} din`;
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div>
        <button onClick={() => setAdding(v => !v)} style={btn(adding ? "#f1f5f9" : ACCENT, adding ? "#64748b" : "#fff")}>
          {adding ? "✕ Cancel" : "+ New Assignment"}
        </button>
      </div>
      {adding && (
        <div style={{ ...card, display: "flex", flexDirection: "column", gap: 12 }}>
          <div><label style={lbl}>Assignment</label><input style={input} value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Lesson plan file submission" /></div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <div style={{ flex: "1 1 150px" }}><label style={lbl}>Subject (optional)</label><input style={input} value={subject} onChange={e => setSubject(e.target.value)} /></div>
            <div style={{ flex: "1 1 150px" }}><label style={lbl}>Due date</label><input style={input} type="date" value={due} onChange={e => setDue(e.target.value)} /></div>
          </div>
          <div><label style={lbl}>Note (optional)</label><input style={input} value={note} onChange={e => setNote(e.target.value)} placeholder="Kya karna hai / kise dena hai" /></div>
          <div><button style={btn(ACCENT, "#fff")} onClick={save}>Save assignment</button></div>
        </div>
      )}
      {list.length === 0 && !adding && (
        <div style={{ ...card, textAlign: "center", color: "#94a3b8", fontFamily: FONT, fontSize: 14, borderStyle: "dashed" }}>
          Koi assignment nahi. Upar se add karo — due date se pehle login par reminder aayega.
        </div>
      )}
      {list.map(a => (
        <div key={a.id} style={{ ...card, display: "flex", alignItems: "flex-start", gap: 12, opacity: a.doneAt ? 0.7 : 1 }}>
          <button style={{ ...checkbox(!!a.doneAt), marginTop: 2 }} aria-label="Toggle done"
            onClick={() => act(b => { const x = b.assignments.find(y => y.id === a.id); if (x) { if (x.doneAt) delete x.doneAt; else x.doneAt = todayStr(); } })}>
            {a.doneAt ? "✓" : ""}
          </button>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: FONT, fontSize: 15, fontWeight: 600, color: a.doneAt ? "#94a3b8" : "#0f172a", textDecoration: a.doneAt ? "line-through" : "none" }}>{a.title}</div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 6 }}>
              {!a.doneAt && <span style={dueChip(a.due)}>{dueText(a.due)}</span>}
              {a.subject && <span style={chip("#f1f5f9", "#64748b")}>{a.subject}</span>}
              {a.doneAt && <span style={chip("#ecfdf5", "#047857")}>🗑 {daysLeftToDelete(a.doneAt)} din me auto-delete</span>}
            </div>
            {a.note && <div style={{ fontFamily: FONT, fontSize: 13, color: "#64748b", marginTop: 6 }}>{a.note}</div>}
          </div>
          <button style={{ ...smallBtn, color: "#dc2626" }} aria-label="Delete"
            onClick={() => { if (confirm(`Delete "${a.title}"?`)) act(b => { b.assignments = b.assignments.filter(x => x.id !== a.id); }); }}>🗑</button>
        </div>
      ))}
    </div>
  );
}
