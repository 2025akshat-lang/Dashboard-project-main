import { useState } from "react";
import type { CSSProperties } from "react";
import { artStore, ART_BASE } from "../config/artCraftStore";
import { LinkItem, pillOf, categoryList } from "../config/linkStore";
import { LinkItemForm, LinkIframeModal } from "../ui/linkKit";

const adminBtn = (bg: string, color: string): CSSProperties => ({
  background: bg, color, border: "none", borderRadius: 8, padding: "10px 20px",
  fontFamily: "'Outfit',sans-serif", fontSize: 13, fontWeight: 600, cursor: "pointer",
});

export default function ArtCraftSection({ onBack, isAdmin = false }: { onBack: () => void; isAdmin?: boolean }) {
  const [items, setItems] = useState<LinkItem[]>(() => artStore.get());
  const [active, setActive] = useState<LinkItem | null>(null);
  const [filter, setFilter] = useState("All");
  const [adding, setAdding] = useState(false);
  const [editing, setEditing] = useState<LinkItem | null>(null);

  const pills = Array.from(new Set(items.map(i => pillOf(i.category))));
  const categories = ["All", ...pills];
  const activeFilter = categories.includes(filter) ? filter : "All";
  const shown = items.filter(i => activeFilter === "All" || categoryList(i.category).includes(activeFilter));

  const formProps = {
    noun: "Art item", base: ART_BASE, categories: pills,
    defaultAccent: "#f472b6", defaultIcon: "🎨",
  };

  function renameSection() {
    const next = prompt(`Rename section "${activeFilter}" to:`, activeFilter);
    if (!next || !next.trim() || next.trim() === activeFilter) return;
    setItems(artStore.renameCategory(activeFilter, next.trim()));
    setFilter(next.trim());
  }

  return (
    <div style={{ minHeight: "100vh", background: "#f8fafc", paddingTop: 58 }}>
      {active && <LinkIframeModal url={active.url} title={active.title} tag="Art & Craft" accent={active.accent} onClose={() => setActive(null)} />}

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 20px 80px" }}>
        <button onClick={onBack} style={{ background: "none", border: "none", padding: 0, color: "#475569", fontFamily: "'JetBrains Mono',monospace", fontSize: 11, cursor: "pointer", marginBottom: 28, display: "flex", alignItems: "center", gap: 6 }}>
          ← Back to Dashboard
        </button>

        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 16, marginBottom: 28 }}>
          <div>
            <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: "#f472b6", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 8 }}>Section 4 · Art & Craft</div>
            <h1 style={{ fontFamily: "'Fraunces',serif", fontSize: "clamp(26px,4vw,42px)", fontWeight: 800, color: "#0f172a", margin: "0 0 8px", lineHeight: 1.05 }}>Art &amp; Craft Studio</h1>
            <p style={{ fontFamily: "'Outfit',sans-serif", fontSize: 14, color: "#64748b", margin: 0 }}>
              {items.length} item{items.length !== 1 ? "s" : ""}. Click a card to open it in a full-screen viewer.
            </p>
          </div>
          {isAdmin && (
            <button onClick={() => { setAdding(v => !v); setEditing(null); }}
              style={adminBtn(adding ? "#f1f5f9" : "#f472b6", adding ? "#64748b" : "#fff")}>
              {adding ? "✕ Cancel" : "+ Add Item"}
            </button>
          )}
        </div>

        {isAdmin && adding && (
          <LinkItemForm {...formProps}
            onSave={item => { setItems(artStore.add(item)); setAdding(false); }}
            onCancel={() => setAdding(false)} />
        )}
        {isAdmin && editing && (
          <LinkItemForm key={editing.id} {...formProps} initial={editing}
            onSave={changes => { setItems(artStore.update(editing.id, changes)); setEditing(null); }}
            onCancel={() => setEditing(null)} />
        )}

        {categories.length > 2 || isAdmin ? (
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center", marginBottom: 24 }}>
            {categories.length > 1 && categories.map(cat => (
              <button key={cat} onClick={() => setFilter(cat)}
                style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, padding: "7px 14px", borderRadius: 8, border: "none", cursor: "pointer", background: activeFilter === cat ? "#f472b6" : "#f1f5f9", color: activeFilter === cat ? "#fff" : "#64748b" }}>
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
        ) : null}

        {shown.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 20px", background: "#fff", borderRadius: 14, border: "1px dashed #e2e8f0" }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>🎨</div>
            <div style={{ fontFamily: "'Fraunces',serif", fontSize: 18, color: "#64748b", marginBottom: 6 }}>Nothing here yet</div>
            {isAdmin && <div style={{ fontFamily: "'Outfit',sans-serif", fontSize: 13, color: "#94a3b8" }}>Use “+ Add Item” and paste a GitHub Pages link.</div>}
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 320px), 1fr))", gap: 16 }}>
            {shown.map((it, idx) => (
              <div key={it.id}
                style={{ background: "#fff", border: "1px solid #e2e8f0", borderTop: "3px solid " + it.accent, borderRadius: 14, padding: 22, animation: `cardEntrance 0.4s ease ${idx * 0.06}s both`, boxShadow: "0 1px 4px rgba(0,0,0,0.05)", display: "flex", flexDirection: "column" }}>
                <div style={{ display: "flex", alignItems: "flex-start", gap: 14, marginBottom: 14 }}>
                  <div style={{ width: 48, height: 48, borderRadius: 12, background: it.accent + "14", border: "1px solid " + it.accent + "28", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>{it.icon}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: it.accent, letterSpacing: "0.08em", marginBottom: 4 }}>{it.category}</div>
                    <div style={{ fontFamily: "'Fraunces',serif", fontSize: 17, fontWeight: 800, color: "#0f172a", lineHeight: 1.2 }}>{it.title}</div>
                  </div>
                  {isAdmin && (
                    <div style={{ display: "flex", gap: 4, flexShrink: 0 }}>
                      <button aria-label="Edit" onClick={() => { setEditing(it); setAdding(false); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                        style={{ background: "#f1f5f9", border: "none", borderRadius: 6, padding: "5px 8px", fontSize: 12, cursor: "pointer", color: "#64748b" }}>✏</button>
                      <button aria-label="Delete" onClick={() => { if (confirm(`Delete "${it.title}"?`)) setItems(artStore.remove(it.id)); }}
                        style={{ background: "#fee2e2", border: "none", borderRadius: 6, padding: "5px 8px", fontSize: 12, cursor: "pointer", color: "#dc2626" }}>🗑</button>
                    </div>
                  )}
                </div>
                {it.subtitle && <p style={{ fontFamily: "'Outfit',sans-serif", fontSize: 13, color: "#64748b", lineHeight: 1.65, margin: "0 0 12px", flex: 1 }}>{it.subtitle}</p>}
                {it.badge && (
                  <div style={{ marginBottom: 14 }}>
                    <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 9, color: it.accent, background: it.accent + "12", border: "1px solid " + it.accent + "22", borderRadius: 5, padding: "2px 8px" }}>{it.badge}</span>
                  </div>
                )}
                <div style={{ display: "flex", gap: 8 }}>
                  <button onClick={() => setActive(it)}
                    style={{ flex: 1, background: it.accent + "14", border: "1px solid " + it.accent + "28", borderRadius: 9, padding: 10, color: it.accent, fontSize: 13, fontWeight: 700, fontFamily: "'Outfit',sans-serif", cursor: "pointer" }}>
                    Open ▷
                  </button>
                  <a href={it.url} target="_blank" rel="noopener noreferrer"
                    style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 40, background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 9, textDecoration: "none", color: "#64748b", fontSize: 14 }}>↗</a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
