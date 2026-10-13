// boardStore — personal targets, daily checklist, B.Ed counters, assignments.
// Drive D config (content/data). Storage key: knowledgeos_board_v1 (localStorage, this browser only — README B1).
//
// Auto-delete rule: when a target (or assignment) is completed it stays visible for
// KEEP_DAYS days (so you can undo / see history) and is then removed automatically.
// A completed target can be pinned with `keep: true` so it is never auto-deleted.

export type GoalCat = "govt" | "bed";

export interface Topic { id: string; name: string; group: string; doneAt?: string }
/** One progress entry. Plain counters store aggregated {d,n}; "detailed" counters store one entry per lesson with the extra fields. */
export interface LogEntry {
  id?: string; d: string; n: number;
  no?: string;       // lesson plan number
  title?: string;    // lesson plan title
  cls?: string;      // class / grade
  subject?: string;
  with?: string;     // supervisor / peer
  note?: string;
}
export interface Metric {
  id: string; label: string; target: number; log: LogEntry[];
  detailed?: boolean; // true = every +1 asks for lesson no., title, date, class… (B.Ed); false = plain +1/−1
}

export interface Goal {
  id: string;
  cat: GoalCat;          // govt = topic checklist, bed = counters
  title: string;
  deadline: string;      // "" or YYYY-MM-DD
  createdAt: string;     // YYYY-MM-DD
  dailyTarget: number;   // govt: how many topics per day
  topics: Topic[];       // govt
  metrics: Metric[];     // bed
  completedAt?: string;
  keep?: boolean;
}

export interface Assignment {
  id: string; title: string; subject: string; due: string; note: string;
  createdAt: string; doneAt?: string;
}

/** Short record kept after an item is auto-deleted, so lifetime analytics survive. */
export interface ArchiveItem {
  id: string; kind: "goal" | "assignment"; title: string; cat?: GoalCat;
  completedAt: string; onTime?: boolean;
}

export interface Board { goals: Goal[]; assignments: Assignment[]; archive: ArchiveItem[] }

const KEY = "knowledgeos_board_v1";
export const KEEP_DAYS = 7;

// ── date helpers (local time, so India midnight is handled correctly) ─────────
const pad = (n: number) => String(n).padStart(2, "0");
export const dateStr = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const todayStr = () => dateStr();
export function daysBetween(a: string, b: string): number {
  const pa = a.split("-").map(Number), pb = b.split("-").map(Number);
  return Math.round((Date.UTC(pb[0], pb[1] - 1, pb[2]) - Date.UTC(pa[0], pa[1] - 1, pa[2])) / 86400000);
}
export function addDays(s: string, n: number): string {
  const [y, m, d] = s.split("-").map(Number);
  return dateStr(new Date(y, m - 1, d + n));
}
export const uid = () => "b-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

// ── storage ────────────────────────────────────────────────────────────────────
function readRaw(): Board {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || "null");
    if (s && Array.isArray(s.goals) && Array.isArray(s.assignments)) {
      if (!Array.isArray(s.archive)) s.archive = [];
      return s as Board;
    }
  } catch { /* empty */ }
  return { goals: [], assignments: [], archive: [] };
}

function write(b: Board) {
  try { localStorage.setItem(KEY, JSON.stringify(b)); }
  catch { alert("Could not save (browser storage is full or blocked)."); }
}

export const metricCurrent = (m: Metric) => Math.max(0, m.log.reduce((s, e) => s + e.n, 0));

export function isGoalComplete(g: Goal): boolean {
  if (g.cat === "govt") return g.topics.length > 0 && g.topics.every(t => !!t.doneAt);
  return g.metrics.length > 0 && g.metrics.every(m => metricCurrent(m) >= m.target);
}

/** Sets/clears completedAt and removes anything older than KEEP_DAYS. Mutates and returns b. */
export function normalize(b: Board): Board {
  const t = todayStr();
  for (const g of b.goals) {
    if (isGoalComplete(g)) { if (!g.completedAt) g.completedAt = t; }
    else delete g.completedAt;
  }
  // every log entry gets an id (needed for editing/deleting single entries)
  for (const g of b.goals) for (const m of g.metrics) for (const e of m.log) if (!e.id) e.id = uid();

  // auto-delete expired completed items, but keep a short archive record for lifetime analytics
  const arch = b.archive || [];
  const goals: Goal[] = [];
  for (const g of b.goals) {
    if (g.completedAt && !g.keep && daysBetween(g.completedAt, t) >= KEEP_DAYS) {
      arch.unshift({ id: g.id, kind: "goal", title: g.title, cat: g.cat, completedAt: g.completedAt });
    } else goals.push(g);
  }
  const assigns: Assignment[] = [];
  for (const a of b.assignments) {
    if (a.doneAt && daysBetween(a.doneAt, t) >= KEEP_DAYS) {
      arch.unshift({ id: a.id, kind: "assignment", title: a.title, completedAt: a.doneAt, onTime: a.doneAt <= a.due });
    } else assigns.push(a);
  }
  b.goals = goals;
  b.assignments = assigns;
  b.archive = arch.slice(0, 200);
  return b;
}

/** Read + auto-delete expired completed items. */
export function loadBoard(): Board {
  const before = JSON.stringify(readRaw());
  const b = normalize(JSON.parse(before) as Board);
  if (JSON.stringify(b) !== before) write(b);
  return b;
}

/** Load → change → save → return new board. */
export function mutate(fn: (b: Board) => void): Board {
  const b = loadBoard();
  fn(b);
  normalize(b);
  write(b);
  return b;
}

export const daysLeftToDelete = (doneAt: string) => Math.max(0, KEEP_DAYS - daysBetween(doneAt, todayStr()));

// ── progress & analysis ───────────────────────────────────────────────────────
export function goalProgress(g: Goal): { done: number; total: number; pct: number } {
  let done = 0, total = 0;
  if (g.cat === "govt") {
    total = g.topics.length;
    done = g.topics.filter(t => t.doneAt).length;
  } else {
    for (const m of g.metrics) { total += m.target; done += Math.min(metricCurrent(m), m.target); }
  }
  return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
}

/** Topics to show on today's checklist: those already ticked today + next pending ones up to dailyTarget. */
export function todayTopics(g: Goal): Topic[] {
  if (g.cat !== "govt") return [];
  const t = todayStr();
  const doneToday = g.topics.filter(x => x.doneAt === t);
  const need = Math.max(0, (g.dailyTarget || 1) - doneToday.length);
  const pending = g.topics.filter(x => !x.doneAt).slice(0, need);
  const ids = new Set([...doneToday, ...pending].map(x => x.id));
  return g.topics.filter(x => ids.has(x.id));
}

function eventsByDay(g: Goal): Record<string, number> {
  const map: Record<string, number> = {};
  if (g.cat === "govt") {
    for (const t of g.topics) if (t.doneAt) map[t.doneAt] = (map[t.doneAt] || 0) + 1;
  } else {
    for (const m of g.metrics) for (const e of m.log) map[e.d] = (map[e.d] || 0) + e.n;
  }
  return map;
}

export type Verdict = "done" | "good" | "slow" | "behind" | "none";
export interface Pace { verdict: Verdict; label: string; text: string; remaining: number }

export function goalPace(g: Goal): Pace {
  const t = todayStr();
  const p = goalProgress(g);
  const remaining = Math.max(0, p.total - p.done);
  if (p.total === 0) return { verdict: "none", label: "Setup baaki", text: g.cat === "govt" ? "Topics add karo." : "Counters add karo.", remaining };
  if (remaining === 0) return { verdict: "done", label: "Complete", text: "Target poora ho gaya 🎉", remaining };

  const ev = eventsByDay(g);
  let last7 = 0;
  for (let i = 0; i < 7; i++) last7 += Math.max(0, ev[addDays(t, -i)] || 0);
  const span = Math.max(1, Math.min(7, daysBetween(g.createdAt, t) + 1));
  const rate = last7 / span;
  const unit = g.cat === "govt" ? "topics" : "entries";

  if (g.deadline) {
    const left = daysBetween(t, g.deadline);
    if (left < 0) return { verdict: "behind", label: "Deadline nikal gayi", text: `${-left} din pehle deadline thi, ${remaining} ${unit} baaki.`, remaining };
    const need = remaining / Math.max(left, 1);
    const ratio = need > 0 ? rate / need : 1;
    const base = `Roz ~${need.toFixed(1)} ${unit} chahiye, abhi ~${rate.toFixed(1)}/din ho raha hai (${left} din bache).`;
    if (ratio >= 1) return { verdict: "good", label: "On track", text: base, remaining };
    if (ratio >= 0.6) return { verdict: "slow", label: "Thoda peeche", text: base, remaining };
    return { verdict: "behind", label: "Kaafi peeche", text: base, remaining };
  }
  if (rate > 0) {
    return { verdict: "good", label: "Chal raha hai", text: `Isi speed (~${rate.toFixed(1)}/din) se ~${Math.ceil(remaining / rate)} din me complete.`, remaining };
  }
  return { verdict: "none", label: "Ruka hua", text: "Pichle 7 din me koi progress nahi hui.", remaining };
}

export function getStreak(b: Board): number {
  const days = new Set<string>();
  for (const g of b.goals) {
    for (const t of g.topics) if (t.doneAt) days.add(t.doneAt);
    for (const m of g.metrics) for (const e of m.log) if (e.n > 0) days.add(e.d);
  }
  for (const a of b.assignments) if (a.doneAt) days.add(a.doneAt);
  let d = todayStr();
  if (!days.has(d)) d = addDays(d, -1); // today not over yet — don't break the streak
  let n = 0;
  while (days.has(d)) { n++; d = addDays(d, -1); }
  return n;
}

export function getWeekActivity(b: Board): number {
  const t = todayStr();
  let n = 0;
  for (const g of b.goals) {
    const ev = eventsByDay(g);
    for (let i = 0; i < 7; i++) n += Math.max(0, ev[addDays(t, -i)] || 0);
  }
  for (const a of b.assignments) if (a.doneAt && daysBetween(a.doneAt, t) < 7) n++;
  return n;
}

// ── alerts (shown after login + on Home + badge in navbar) ────────────────────
export interface Alert { id: string; level: "red" | "amber" | "blue"; text: string }

export function getAlerts(b: Board): Alert[] {
  const t = todayStr();
  const out: Alert[] = [];

  for (const a of b.assignments) {
    if (a.doneAt || !a.due) continue;
    const diff = daysBetween(t, a.due);
    if (diff < 0) out.push({ id: a.id, level: "red", text: `⏰ "${a.title}" ${-diff} din se overdue hai` });
    else if (diff === 0) out.push({ id: a.id, level: "red", text: `⏰ "${a.title}" aaj due hai` });
    else if (diff === 1) out.push({ id: a.id, level: "amber", text: `📝 "${a.title}" kal due hai` });
    else if (diff <= 3) out.push({ id: a.id, level: "amber", text: `📝 "${a.title}" ${diff} din me due hai` });
  }

  for (const g of b.goals) {
    if (g.completedAt) continue;
    if (g.cat === "govt") {
      const pending = todayTopics(g).filter(x => !x.doneAt).length;
      if (pending > 0) out.push({ id: g.id + "-today", level: "blue", text: `📚 ${g.title}: aaj ke ${pending} topic baaki` });
    }
    if (g.deadline) {
      const left = daysBetween(t, g.deadline);
      const rem = goalPace(g).remaining;
      if (left < 0) out.push({ id: g.id + "-dl", level: "red", text: `🎯 ${g.title}: deadline nikal gayi, ${rem} baaki` });
      else if (left <= 7) out.push({ id: g.id + "-dl", level: "amber", text: `🎯 ${g.title}: ${left} din me deadline, ${rem} baaki` });
    }
  }

  const order = { red: 0, amber: 1, blue: 2 };
  return out.sort((x, y) => order[x.level] - order[y.level]);
}

// ── analytics helpers ─────────────────────────────────────────────────────────
/** Work done per day over the last n days (topics ticked + entries logged + assignments finished). */
export function activityByDay(b: Board, n: number): { d: string; n: number }[] {
  const t = todayStr();
  const total: Record<string, number> = {};
  for (const g of b.goals) {
    const ev = eventsByDay(g);
    for (const k of Object.keys(ev)) total[k] = (total[k] || 0) + Math.max(0, ev[k]);
  }
  for (const a of b.assignments) if (a.doneAt) total[a.doneAt] = (total[a.doneAt] || 0) + 1;
  return Array.from({ length: n }, (_, i) => { const d = addDays(t, i - (n - 1)); return { d, n: total[d] || 0 }; });
}

export interface Series { days: string[]; actual: (number | null)[]; ideal: (number | null)[] | null; total: number }

/** Cumulative progress (actual) vs straight-line plan to the deadline (ideal). */
export function goalSeries(g: Goal): Series {
  const t = todayStr();
  const ev = eventsByDay(g);
  const total = goalProgress(g).total;
  let start = g.createdAt;
  for (const k of Object.keys(ev)) if (k < start) start = k;
  const end = g.deadline && g.deadline > t ? g.deadline : t;
  if (daysBetween(start, end) > 120) start = addDays(end, -120);
  let cum = 0;
  for (const k of Object.keys(ev)) if (k < start) cum += Math.max(0, ev[k]);
  const len = daysBetween(start, end) + 1;
  const dl = g.deadline ? Math.max(1, daysBetween(start, g.deadline)) : 0;
  const days: string[] = [], actual: (number | null)[] = [], ideal: (number | null)[] = [];
  for (let i = 0; i < len; i++) {
    const d = addDays(start, i);
    cum += Math.max(0, ev[d] || 0);
    days.push(d);
    actual.push(d <= t ? cum : null);
    ideal.push(dl ? Math.min(total, (total * i) / dl) : null);
  }
  return { days, actual, ideal: g.deadline ? ideal : null, total };
}

/** Detailed lesson entries grouped by subject or class. */
export function entryBreakdown(g: Goal, key: "subject" | "cls"): { label: string; n: number }[] {
  const map: Record<string, number> = {};
  for (const m of g.metrics) for (const e of m.log) {
    if (e.n <= 0 || (!e.title && !e.no)) continue;
    const k = (e[key] || "").trim() || "Not set";
    map[k] = (map[k] || 0) + e.n;
  }
  return Object.entries(map).map(([label, n]) => ({ label, n })).sort((a, b) => b.n - a.n);
}

/** Per subject/group completion for a topic checklist. */
export function groupStats(g: Goal): { name: string; done: number; total: number }[] {
  const names = Array.from(new Set(g.topics.map(t => t.group)));
  return names.map(name => {
    const items = g.topics.filter(t => t.group === name);
    return { name, done: items.filter(t => t.doneAt).length, total: items.length };
  });
}
