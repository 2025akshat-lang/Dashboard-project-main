// Shared UI for "link item" sections (Simulations, Art & Craft).
import { useState, useEffect } from "react";
import type { CSSProperties } from "react";
import { LinkItem, NewLinkItem, ACCENT_OPTIONS, ICON_OPTIONS, normalizeUrl } from "../config/linkStore";

const inp: CSSProperties = {
  background: "#fff", border: "1px solid #e2e8f0", borderRadius: 8,
  padding: "9px 12px", fontFamily: "'Outfit',sans-serif", fontSize: 13,
  color: "#0f172a", outline: "none", width: "100%", boxSizing: "border-box",
};
const lbl: CSSProperties = { fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: "#64748b", display: "block", marginBottom: 4 };
const btn = (bg: string, color: string): CSSProperties => ({
  background: bg, color, border: "none", borderRadius: 8, padding: "9px 18px",
  fontFamily: "'Outfit',sans-serif", fontSize: 13, fontWeight: 600, cursor: "pointer",
});

// ── Add / Edit form ───────────────────────────────────────────────────────────
export function LinkItemForm({ initial, noun, base, categories, defaultAccent, defaultIcon, onSave, onCancel }: {
  initial?: LinkItem;
  noun: string;                 // "Simulation", "Art item"
  base: string;                 // used when only a file name is typed
  categories: string[];         // existing sections (suggestions)
  defaultAccent: string;
  defaultIcon: string;
  onSave: (item: NewLinkItem) => void;
  onCancel: () => void;
}) {
  const [title, setTitle] = useState(initial?.title || "");
  const [url, setUrl] = useState(initial?.url || "");
  const [category, setCategory] = useState(initial?.category || "");
  const [subtitle, setSubtitle] = useState(initial?.subtitle ?? "");
  const [badge, setBadge] = useState(initial?.badge ?? "");
  const [icon, setIcon] = useState(initial?.icon || defaultIcon);
  const [accent, setAccent] = useState(initial?.accent || defaultAccent);
  const [error, setError] = useState("");

  function submit() {
    if (!title.trim()) { setError("Title is required."); return; }
    const fixed = normalizeUrl(url, base);
    if (!fixed) { setError("Enter a valid https:// link (or just the file name, e.g. Water_cycle.html)."); return; }
    onSave({
      title: title.trim(),
      url: fixed,
      category: category.trim() || "General",
      subtitle: subtitle.trim(),
      badge: badge.trim(),
      icon, accent,
    });
  }

  return (
    <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 16, padding: 22, marginBottom: 24, boxShadow: "0 1px 4px rgba(0,0,0,0.05)" }}>
      <div style={{ fontFamily: "'Fraunces',serif", fontSize: 16, fontWeight: 800, color: "#0f172a", marginBottom: 18 }}>
        {initial ? `Edit ${noun}` : `Add New ${noun}`}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))", gap: 12, marginBottom: 12 }}>
        <div>
          <label style={lbl}>TITLE *</label>
          <input value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Electrolysis" style={inp} />
        </div>
        <div>
          <label style={lbl}>SECTION (type a new name to create one)</label>
          <input value={category} onChange={e => setCategory(e.target.value)} list="link-cats" placeholder="e.g. Chemistry" style={inp} />
          <datalist id="link-cats">{categories.map(c => <option key={c} value={c} />)}</datalist>
        </div>
        <div>
          <label style={lbl}>SMALL TEXT ON CARD</label>
          <input value={subtitle} onChange={e => setSubtitle(e.target.value)} placeholder="e.g. Class 10th Science Model" style={inp} />
        </div>
        <div>
          <label style={lbl}>BADGE (optional)</label>
          <input value={badge} onChange={e => setBadge(e.target.value)} placeholder="e.g. 3D Simulation" style={inp} />
        </div>
      </div>

      <div style={{ marginBottom: 12 }}>
        <label style={lbl}>GITHUB PAGES LINK OR FILE NAME *</label>
        <input value={url} onChange={e => { setUrl(e.target.value); setError(""); }}
          placeholder="https://username.github.io/repo/file.html"
          style={inp} />
        <div style={{ fontFamily: "'Outfit',sans-serif", fontSize: 11, color: "#94a3b8", marginTop: 4 }}>
          Only a file name (e.g. <b>Electrolysis.html</b>) also works: it is looked up in {base.replace("https://", "")}
        </div>
      </div>

      <div style={{ marginBottom: 12 }}>
        <label style={{ ...lbl, marginBottom: 6 }}>ICON (used on cards without a drawn thumbnail)</label>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {ICON_OPTIONS.map(ic => (
            <button key={ic} onClick={() => setIcon(ic)}
              style={{ width: 36, height: 36, borderRadius: 8, border: `2px solid ${icon === ic ? "#8b5cf6" : "#e2e8f0"}`, background: icon === ic ? "#ede9fe" : "#fff", fontSize: 18, cursor: "pointer" }}>
              {ic}
            </button>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: 16 }}>
        <label style={{ ...lbl, marginBottom: 6 }}>ACCENT COLOR</label>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {ACCENT_OPTIONS.map(c => (
            <button key={c} onClick={() => setAccent(c)}
              style={{ width: 28, height: 28, borderRadius: "50%", border: `3px solid ${accent === c ? "#0f172a" : "transparent"}`, background: c, cursor: "pointer" }} />
          ))}
        </div>
      </div>

      {error && <div style={{ fontFamily: "'Outfit',sans-serif", fontSize: 12, color: "#dc2626", marginBottom: 10 }}>{error}</div>}

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <button onClick={submit} style={btn("#8b5cf6", "#fff")}>{initial ? "Save Changes →" : `Add ${noun} →`}</button>
        <button onClick={onCancel} style={btn("#f1f5f9", "#64748b")}>Cancel</button>
      </div>
    </div>
  );
}

// ── Full-screen viewer ────────────────────────────────────────────────────────
export function LinkIframeModal({ url, title, tag, accent, onClose }: {
  url: string; title: string; tag: string; accent: string; onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 200, background: "rgba(0,0,0,0.92)", display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, padding: "10px 18px", background: "#0f172a", borderBottom: "1px solid #1e293b", flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: accent, boxShadow: `0 0 8px ${accent}`, flexShrink: 0 }} />
          <span style={{ fontFamily: "'Outfit',sans-serif", fontSize: 14, fontWeight: 600, color: "#f1f5f9", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{title}</span>
          <span className="hide-mobile" style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: "#475569" }}>· {tag}</span>
        </div>
        <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
          <a href={url} target="_blank" rel="noopener noreferrer" style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: "#94a3b8", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 6, padding: "7px 14px", textDecoration: "none" }}>New tab ↗</a>
          <button onClick={onClose} style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: "#f87171", background: "rgba(248,113,113,0.1)", border: "1px solid rgba(248,113,113,0.25)", borderRadius: 6, padding: "7px 14px", cursor: "pointer" }}>✕ Close</button>
        </div>
      </div>
      <iframe src={url} title={title} sandbox="allow-scripts allow-same-origin allow-forms allow-popups" style={{ flex: 1, border: "none", width: "100%", height: "100%" }} allow="fullscreen" />
    </div>
  );
}
