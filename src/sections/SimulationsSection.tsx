import { useState } from "react";
import type { ComponentType, CSSProperties } from "react";
import { simStore, SIM_BASE } from "../config/simulationStore";
import { LinkItem, pillOf, categoryList } from "../config/linkStore";
import { LinkItemForm, LinkIframeModal } from "../ui/linkKit";

// Hand-drawn SVG thumbnails for the original simulations (key = seed id).
// Items added by the admin get a default icon thumbnail instead.
const THUMBS: Record<string, ComponentType> = {
  watercycle: WaterCycleThumb,
  evaporation: EvaporationThumb,
  distillation: DistillationThumb,
  crystallization: CrystalThumb,
  vacuum: VacuumThumb,
  mixture: MixtureThumb,
  chromatography: ChromaThumb,
  sublimation: SublimationThumb,
  mindmap: MindmapThumb,
};

// ─── Thumbnail SVGs ────────────────────────────────────────────────────────────

function WaterCycleThumb() {
  return (
    <svg viewBox="0 0 280 190" style={{ width: "100%", height: "100%" }}>
      <rect width="280" height="190" fill="#dbeafe" />
      <ellipse cx="80" cy="55" rx="50" ry="30" fill="#94a3b8" opacity=".8" />
      <circle cx="190" cy="40" r="28" fill="#fde68a" />
      <rect x="0" y="140" width="280" height="50" fill="#3b82f6" opacity=".5" />
      {[60, 75, 90].map((x, i) => (
        <line key={i} x1={x} y1="80" x2={x - 4} y2="105" stroke="#60a5fa" strokeWidth="2" strokeDasharray="4 3" />
      ))}
      <path d="M 60 130 Q 140 80 220 130" stroke="#0ea5e9" strokeWidth="2" fill="none" strokeDasharray="6 4" />
      <text x="140" y="175" textAnchor="middle" fill="#1e40af" fontSize="12" fontWeight="700">Water Cycle</text>
    </svg>
  );
}

function EvaporationThumb() {
  return (
    <svg viewBox="0 0 280 190" style={{ width: "100%", height: "100%" }}>
      <rect width="280" height="190" fill="#ecfdf5" />
      <rect x="30" y="80" width="80" height="70" rx="4" fill="#bfdbfe" stroke="#3b82f6" strokeWidth="2" />
      <text x="70" y="68" textAnchor="middle" fill="#1d4ed8" fontSize="10" fontWeight="700">Surface Only</text>
      <rect x="170" y="60" width="80" height="90" rx="4" fill="#bfdbfe" stroke="#3b82f6" strokeWidth="2" />
      <text x="210" y="48" textAnchor="middle" fill="#1d4ed8" fontSize="10" fontWeight="700">Bulk Process</text>
      {[45, 60, 75].map((x, i) => <line key={i} x1={x} y1="78" x2={x} y2="55" stroke="#60a5fa" strokeWidth="2" strokeDasharray="3 2" />)}
      {[180, 195, 210, 225].map((x, i) => <circle key={i} cx={x} cy={90 + i * 15} r="5" fill="#60a5fa" opacity=".7" />)}
      <text x="70" y="168" textAnchor="middle" fill="#047857" fontSize="10">Evaporation</text>
      <text x="210" y="168" textAnchor="middle" fill="#dc2626" fontSize="10">Boiling</text>
      <text x="140" y="110" textAnchor="middle" fill="#374151" fontSize="14" fontWeight="800">VS</text>
    </svg>
  );
}

function DistillationThumb() {
  return (
    <svg viewBox="0 0 280 190" style={{ width: "100%", height: "100%" }}>
      <rect width="280" height="190" fill="#f0f9ff" />
      <ellipse cx="70" cy="150" rx="45" ry="25" fill="#bfdbfe" stroke="#3b82f6" strokeWidth="2" />
      <rect x="62" y="100" width="16" height="52" fill="#93c5fd" stroke="#3b82f6" strokeWidth="1.5" />
      <path d="M 90 110 L 180 70 L 220 90" stroke="#64748b" strokeWidth="3" fill="none" strokeLinecap="round" />
      <rect x="175" y="82" width="50" height="16" rx="8" fill="#94a3b8" stroke="#475569" strokeWidth="1.5" />
      <ellipse cx="230" cy="150" rx="30" ry="18" fill="#dbeafe" stroke="#3b82f6" strokeWidth="2" />
      <text x="70" y="186" textAnchor="middle" fill="#1d4ed8" fontSize="10" fontWeight="700">Flask</text>
      <text x="200" y="76" textAnchor="middle" fill="#374151" fontSize="9">Liebig Condenser</text>
      <text x="140" y="185" textAnchor="middle" fill="#0369a1" fontSize="11" fontWeight="700">Distillation Setup</text>
    </svg>
  );
}

function CrystalThumb() {
  return (
    <svg viewBox="0 0 280 190" style={{ width: "100%", height: "100%" }}>
      <rect width="280" height="190" fill="#1e1b4b" />
      <polygon points="140,30 200,80 180,150 100,150 80,80" fill="none" stroke="#818cf8" strokeWidth="3" />
      <polygon points="140,50 185,90 168,140 112,140 95,90" fill="#312e81" opacity=".8" stroke="#a5b4fc" strokeWidth="1.5" />
      <line x1="140" y1="30" x2="140" y2="50" stroke="#c7d2fe" strokeWidth="1.5" />
      <line x1="200" y1="80" x2="185" y2="90" stroke="#c7d2fe" strokeWidth="1.5" />
      <line x1="180" y1="150" x2="168" y2="140" stroke="#c7d2fe" strokeWidth="1.5" />
      <line x1="100" y1="150" x2="112" y2="140" stroke="#c7d2fe" strokeWidth="1.5" />
      <line x1="80" y1="80" x2="95" y2="90" stroke="#c7d2fe" strokeWidth="1.5" />
      <text x="140" y="174" textAnchor="middle" fill="#a5b4fc" fontSize="11" fontWeight="700">Crystal Lattice Grid</text>
    </svg>
  );
}

function VacuumThumb() {
  return (
    <svg viewBox="0 0 280 190" style={{ width: "100%", height: "100%" }}>
      <rect width="280" height="190" fill="#0f172a" />
      <rect x="60" y="50" width="160" height="100" rx="12" fill="none" stroke="#06b6d4" strokeWidth="2.5" />
      <path d="M 100 50 Q 100 20 140 20 Q 180 20 180 50" fill="none" stroke="#06b6d4" strokeWidth="2" />
      <text x="140" y="108" textAnchor="middle" fill="#22d3ee" fontSize="12" fontWeight="700">Low Pressure</text>
      <text x="140" y="125" textAnchor="middle" fill="#22d3ee" fontSize="12" fontWeight="700">Chamber</text>
      {[80, 110, 170, 200].map((x, i) => (
        <circle key={i} cx={x} cy={i % 2 === 0 ? 75 : 90} r="4" fill="#38bdf8" opacity=".6" />
      ))}
      <text x="140" y="175" textAnchor="middle" fill="#0ea5e9" fontSize="11" fontWeight="700">Vacuum Evaporation</text>
    </svg>
  );
}

function MixtureThumb() {
  return (
    <svg viewBox="0 0 280 190" style={{ width: "100%", height: "100%" }}>
      <rect width="280" height="190" fill="#ecfdf5" />
      <ellipse cx="90" cy="140" rx="55" ry="30" fill="#bbf7d0" stroke="#16a34a" strokeWidth="2" />
      <rect x="60" y="80" width="60" height="62" rx="4" fill="#86efac" stroke="#16a34a" strokeWidth="2" />
      <ellipse cx="190" cy="140" rx="55" ry="30" fill="#fde68a" stroke="#d97706" strokeWidth="2" />
      <rect x="160" y="80" width="60" height="62" rx="4" fill="#fcd34d" stroke="#d97706" strokeWidth="2" />
      <text x="90" y="65" textAnchor="middle" fill="#166534" fontSize="11" fontWeight="700">Salt</text>
      <text x="190" y="65" textAnchor="middle" fill="#92400e" fontSize="11" fontWeight="700">Sand</text>
      <path d="M 130 110 Q 140 100 150 110" stroke="#374151" strokeWidth="2" fill="none" />
      <text x="140" y="178" textAnchor="middle" fill="#374151" fontSize="11" fontWeight="700">Mixture Analysis</text>
    </svg>
  );
}

function ChromaThumb() {
  return (
    <svg viewBox="0 0 280 190" style={{ width: "100%", height: "100%" }}>
      <rect width="280" height="190" fill="#f8fafc" />
      <rect x="110" y="20" width="60" height="140" rx="4" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="1.5" />
      <rect x="115" y="130" width="50" height="6" rx="2" fill="#1d4ed8" />
      <text x="200" y="136" fill="#64748b" fontSize="9">Baseline</text>
      <rect x="115" y="100" width="50" height="5" rx="2" fill="#9333ea" />
      <rect x="115" y="80" width="35" height="5" rx="2" fill="#0ea5e9" />
      <rect x="115" y="60" width="20" height="5" rx="2" fill="#f59e0b" />
      <text x="200" y="104" fill="#64748b" fontSize="9">Solvent Front</text>
      <line x1="110" y1="155" x2="170" y2="155" stroke="#374151" strokeWidth="1.5" />
      <text x="140" y="180" textAnchor="middle" fill="#374151" fontSize="11" fontWeight="700">Paper Chromatography</text>
    </svg>
  );
}

function SublimationThumb() {
  return (
    <svg viewBox="0 0 280 190" style={{ width: "100%", height: "100%" }}>
      <rect width="280" height="190" fill="#faf5ff" />
      <rect x="90" y="120" width="100" height="40" rx="6" fill="#c4b5fd" stroke="#7c3aed" strokeWidth="2" />
      <text x="140" y="146" textAnchor="middle" fill="#4c1d95" fontSize="11" fontWeight="700">Solid → Gas</text>
      {[100, 125, 140, 155, 180].map((x, i) => (
        <path key={i} d={`M ${x} 118 Q ${x + 5} 90 ${x} 60`} fill="none" stroke="#a78bfa" strokeWidth="1.5" strokeDasharray="4 3" opacity=".7" />
      ))}
      {[95, 130, 160, 185].map((x, i) => (
        <circle key={i} cx={x} cy={50 + i * 8} r="3" fill="#8b5cf6" opacity=".5" />
      ))}
      <text x="140" y="178" textAnchor="middle" fill="#6d28d9" fontSize="11" fontWeight="700">Sublimation Process</text>
    </svg>
  );
}

function MindmapThumb() {
  return (
    <svg viewBox="0 0 280 190" style={{ width: "100%", height: "100%" }}>
      <rect width="280" height="190" fill="#0f172a" />
      <circle cx="140" cy="95" r="28" fill="#1d4ed8" stroke="#60a5fa" strokeWidth="2" />
      <text x="140" y="99" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="700">Solution</text>
      {[
        [50, 40, "Solute"], [230, 40, "Solvent"], [50, 150, "Concentration"], [230, 150, "Types"],
      ].map(([x, y, label], i) => (
        <g key={i}>
          <line x1="140" y1="95" x2={x as number} y2={y as number} stroke="#3b82f6" strokeWidth="1.5" opacity=".6" />
          <ellipse cx={x as number} cy={y as number} rx="36" ry="18" fill="#1e3a8a" stroke="#3b82f6" strokeWidth="1.5" />
          <text x={x as number} y={(y as number) + 4} textAnchor="middle" fill="#93c5fd" fontSize="9" fontWeight="600">{label as string}</text>
        </g>
      ))}
      <text x="140" y="182" textAnchor="middle" fill="#60a5fa" fontSize="11" fontWeight="700">Mind Map: Solutions</text>
    </svg>
  );
}

// Default thumbnail for admin-added simulations
function DefaultThumb({ icon, accent, title }: { icon: string; accent: string; title: string }) {
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8, background: `linear-gradient(135deg, ${accent}, #0f172a)`, padding: 12, boxSizing: "border-box" }}>
      <div style={{ fontSize: 56, lineHeight: 1 }}>{icon}</div>
      <div style={{ fontFamily: "'Outfit',sans-serif", fontSize: 12, fontWeight: 700, color: "rgba(255,255,255,0.9)", textAlign: "center" }}>{title}</div>
    </div>
  );
}

const adminBtn = (bg: string, color: string): CSSProperties => ({
  background: bg, color, border: "none", borderRadius: 8, padding: "10px 20px",
  fontFamily: "'Outfit',sans-serif", fontSize: 13, fontWeight: 600, cursor: "pointer",
});

// ─── Main Section ─────────────────────────────────────────────────────────────
export default function SimulationsSection({ onBack, isAdmin = false }: { onBack: () => void; isAdmin?: boolean }) {
  const [sims, setSims] = useState<LinkItem[]>(() => simStore.get());
  const [active, setActive] = useState<LinkItem | null>(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [adding, setAdding] = useState(false);
  const [editing, setEditing] = useState<LinkItem | null>(null);

  const pills = Array.from(new Set(sims.map(s => pillOf(s.category))));
  const categories = ["All", ...pills];
  const activeFilter = categories.includes(filter) ? filter : "All";

  const filtered = sims.filter(s => {
    const matchCat = activeFilter === "All" || categoryList(s.category).includes(activeFilter);
    const matchSearch = s.title.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const formProps = {
    noun: "Simulation", base: SIM_BASE, categories: pills,
    defaultAccent: "#06b6d4", defaultIcon: "⌬",
  };

  function renameSection() {
    const next = prompt(`Rename section "${activeFilter}" to:`, activeFilter);
    if (!next || !next.trim() || next.trim() === activeFilter) return;
    setSims(simStore.renameCategory(activeFilter, next.trim()));
    setFilter(next.trim());
  }

  return (
    <div style={{ minHeight: "100vh", paddingTop: 58 }}>
      {active && <LinkIframeModal url={active.url} title={active.title} tag="Interactive Simulation" accent={active.accent} onClose={() => setActive(null)} />}

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 24px 80px" }}>
        {/* Back + header */}
        <button onClick={onBack} style={{ background: "none", border: "none", color: "#475569", fontFamily: "'JetBrains Mono',monospace", fontSize: 11, cursor: "pointer", marginBottom: 28, display: "flex", alignItems: "center", gap: 6 }}>
          ← Back to Dashboard
        </button>

        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 16, marginBottom: 28 }}>
          <div>
            <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: "#06b6d4", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 10 }}>
              Section 1 · Simulations & Animations
            </div>
            <h1 style={{ fontFamily: "'Fraunces',serif", fontSize: "clamp(28px,4vw,48px)", fontWeight: 800, color: "#0f172a", margin: "0 0 10px", lineHeight: 1.05 }}>
              Interactive Science Models
            </h1>
            <p style={{ fontFamily: "'Outfit',sans-serif", fontSize: 15, color: "#64748b", margin: 0 }}>
              {sims.length} simulation{sims.length !== 1 ? "s" : ""}. Click a card to run it inside the page or open it in a new tab.
            </p>
          </div>
          {isAdmin && (
            <button onClick={() => { setAdding(v => !v); setEditing(null); }}
              style={adminBtn(adding ? "#f1f5f9" : "#06b6d4", adding ? "#64748b" : "#fff")}>
              {adding ? "✕ Cancel" : "+ Add Simulation"}
            </button>
          )}
        </div>

        {isAdmin && adding && (
          <LinkItemForm {...formProps}
            onSave={item => { setSims(simStore.add(item)); setAdding(false); }}
            onCancel={() => setAdding(false)} />
        )}
        {isAdmin && editing && (
          <LinkItemForm key={editing.id} {...formProps} initial={editing}
            onSave={changes => { setSims(simStore.update(editing.id, changes)); setEditing(null); }}
            onCancel={() => setEditing(null)} />
        )}

        {/* Search + filter */}
        <div style={{ display: "flex", gap: 12, marginBottom: 28, flexWrap: "wrap", alignItems: "center" }}>
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search simulations..."
            style={{ flex: "1 1 220px", maxWidth: 320, background: "#fff", border: "1px solid #e2e8f0", borderRadius: 10, padding: "10px 14px", color: "#0f172a", fontSize: 13, fontFamily: "'Outfit',sans-serif", outline: "none", boxSizing: "border-box" }} />
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
            {categories.map((cat) => (
              <button key={cat} onClick={() => setFilter(cat)}
                style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, padding: "7px 14px", borderRadius: 8, border: "none", cursor: "pointer", background: activeFilter === cat ? "#06b6d4" : "#f1f5f9", color: activeFilter === cat ? "#fff" : "#64748b", transition: "all 0.15s" }}>
                {cat}
              </button>
            ))}
            {isAdmin && activeFilter !== "All" && (
              <button onClick={renameSection}
                style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, padding: "7px 12px", borderRadius: 8, border: "1px dashed #94a3b8", cursor: "pointer", background: "none", color: "#64748b" }}>
                ✏ Rename "{activeFilter}"
              </button>
            )}
          </div>
        </div>

        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "60px 20px", background: "#fff", borderRadius: 14, border: "1px dashed #e2e8f0", fontFamily: "'Outfit',sans-serif", fontSize: 14, color: "#94a3b8" }}>
            {sims.length === 0 ? (isAdmin ? "No simulations yet. Use “+ Add Simulation”." : "No simulations yet.") : "Nothing matches your search."}
          </div>
        )}

        {/* Gallery grid — dark card style matching e-portfolio */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(min(100%, 260px),1fr))", gap: 22 }}>
          {filtered.map((sim, idx) => {
            const Thumb = sim.thumbKey ? THUMBS[sim.thumbKey] : undefined;
            return (
              <div key={sim.id}
                style={{ background: "#0d1117", borderRadius: 18, overflow: "hidden", cursor: "pointer", border: "1px solid rgba(255,255,255,0.08)", boxShadow: "0 10px 30px rgba(0,0,0,0.4)", transition: "transform 0.3s ease, box-shadow 0.3s ease", animation: `cardEntrance 0.4s ease ${idx * 0.05}s both` }}
                onMouseEnter={(e) => { const el = e.currentTarget; el.style.transform = "translateY(-6px)"; el.style.boxShadow = "0 16px 40px rgba(0,229,255,0.2)"; }}
                onMouseLeave={(e) => { const el = e.currentTarget; el.style.transform = "translateY(0)"; el.style.boxShadow = "0 10px 30px rgba(0,0,0,0.4)"; }}
                onClick={() => setActive(sim)}
              >
                {/* Thumbnail */}
                <div style={{ width: "100%", height: 190, position: "relative", overflow: "hidden", background: "#eef7ff" }}>
                  {Thumb ? <Thumb /> : <DefaultThumb icon={sim.icon} accent={sim.accent} title={sim.title} />}
                  {isAdmin && (
                    <div style={{ position: "absolute", top: 8, right: 8, display: "flex", gap: 6 }} onClick={(e) => e.stopPropagation()}>
                      <button aria-label="Edit" onClick={() => { setEditing(sim); setAdding(false); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                        style={{ background: "rgba(255,255,255,0.92)", border: "none", borderRadius: 8, padding: "6px 9px", fontSize: 13, cursor: "pointer", color: "#334155" }}>✏</button>
                      <button aria-label="Delete" onClick={() => { if (confirm(`Delete "${sim.title}"?`)) setSims(simStore.remove(sim.id)); }}
                        style={{ background: "rgba(254,226,226,0.95)", border: "none", borderRadius: 8, padding: "6px 9px", fontSize: 13, cursor: "pointer", color: "#dc2626" }}>🗑</button>
                    </div>
                  )}
                </div>
                {/* Card content */}
                <div style={{ padding: 16, background: "#0d1117" }}>
                  <div style={{ fontSize: 16, fontWeight: 700, color: "#fff", marginBottom: 8, lineHeight: 1.3, fontFamily: "'Outfit',sans-serif" }}>
                    {sim.title}
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 10, gap: 8 }}>
                    <span style={{ fontSize: 13, color: "#94a3b8", fontFamily: "'Outfit',sans-serif" }}>{sim.subtitle}</span>
                    {sim.badge && (
                      <span style={{ background: "#0284c7", color: "#fff", padding: "5px 12px", borderRadius: 8, fontWeight: 600, fontSize: 11, letterSpacing: "0.3px", fontFamily: "'Outfit',sans-serif", whiteSpace: "nowrap" }}>
                        {sim.badge}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
