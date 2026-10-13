import { useState, useEffect } from "react";
import { DASHBOARD_CONTAINERS } from "./config/content";
import { MENU_GROUPS } from "./config/menuGroups";

interface Props {
  userName: string;
  onNavigate: (page: string) => void;
  currentPage: string;
  onLogout: () => void;
  isAdmin: boolean;
  boardBadge?: number; // number of pending reminders from My Board
}

// ─── Navbar with burger menu (all sections live inside the menu) ─────────────
export function NavBar({ userName, onNavigate, currentPage, onLogout, isAdmin, boardBadge = 0 }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // Esc closes the menu
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const enabled = DASHBOARD_CONTAINERS.filter(c => c.enabled);
  const byId = new Map(enabled.map(c => [c.id, c]));
  const used = new Set<string>();
  const groups = MENU_GROUPS.map(g => ({
    title: g.title,
    items: g.ids.map(id => byId.get(id)).filter((c): c is NonNullable<typeof c> => !!c),
  })).filter(g => g.items.length > 0);
  groups.forEach(g => g.items.forEach(c => used.add(c.id)));
  const rest = enabled.filter(c => !used.has(c.id));
  if (rest.length > 0) groups.push({ title: "More", items: rest });

  const go = (id: string) => { onNavigate(id); setMenuOpen(false); };

  const itemStyle = (active: boolean): React.CSSProperties => ({
    display: "flex", alignItems: "center", gap: 12, width: "100%",
    background: active ? "#f5f3ff" : "none", border: "none", textAlign: "left", cursor: "pointer",
    padding: "10px 10px", borderRadius: 10,
    fontFamily: "'Outfit',sans-serif", fontSize: 15,
    color: active ? "#8b5cf6" : "#334155", fontWeight: active ? 700 : 500,
  });

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: "#ffffff",
      boxShadow: scrolled ? "0 1px 12px rgba(0,0,0,0.08)" : "0 1px 0 #e2e8f0",
      transition: "box-shadow 0.25s",
    }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 20px", height: 58, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {/* Logo */}
        <button onClick={() => go("home")} style={{ display: "flex", alignItems: "center", gap: 9, background: "none", border: "none", cursor: "pointer" }}>
          <div style={{ width: 32, height: 32, borderRadius: 9, background: "linear-gradient(135deg,#8b5cf6,#06b6d4)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Fraunces',serif", fontSize: 15, fontWeight: 800, color: "#fff" }}>K</div>
          <span style={{ color: "#0f172a", fontSize: 15, fontWeight: 700, fontFamily: "'Outfit',sans-serif", letterSpacing: "-0.01em" }}>KnowledgeOS</span>
        </button>

        {/* Right side */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div className="desktop-nav" style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 30, height: 30, borderRadius: "50%", background: "linear-gradient(135deg,#8b5cf6,#ec4899)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: "#fff" }}>
              {userName.charAt(0).toUpperCase()}
            </div>
            <span style={{ fontSize: 13, color: "#0f172a", fontFamily: "'Outfit',sans-serif", fontWeight: 600 }}>{userName}</span>
          </div>

          {/* My Board shortcut with reminder badge */}
          <button onClick={() => go("myboard")} aria-label={`My Board, ${boardBadge} reminders`}
            style={{ position: "relative", background: currentPage === "myboard" ? "#f5f3ff" : "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 8, fontSize: 16, cursor: "pointer", padding: "4px 9px", lineHeight: 1.3 }}>
            🎯
            {boardBadge > 0 && (
              <span style={{ position: "absolute", top: -6, right: -6, minWidth: 18, height: 18, padding: "0 4px", borderRadius: 9, background: "#ef4444", color: "#fff", fontFamily: "'JetBrains Mono',monospace", fontSize: 10, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", boxSizing: "border-box" }}>
                {boardBadge > 9 ? "9+" : boardBadge}
              </span>
            )}
          </button>

          <button onClick={onLogout} style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: "#64748b", background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 7, padding: "6px 12px", cursor: "pointer" }}>
            Sign out
          </button>
          {/* Burger — shown on every screen size */}
          <button onClick={() => setMenuOpen(o => !o)} aria-label="Menu" aria-expanded={menuOpen}
            style={{ background: "none", border: "1px solid #e2e8f0", borderRadius: 8, color: "#64748b", fontSize: 18, cursor: "pointer", padding: "4px 10px", lineHeight: 1 }}>
            {menuOpen ? "✕" : "≡"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <>
          {/* Backdrop: tap outside to close */}
          <div onClick={() => setMenuOpen(false)}
            style={{ position: "fixed", top: 58, left: 0, right: 0, bottom: 0, background: "rgba(15,23,42,0.25)", zIndex: -1 }} />
          <div style={{ borderTop: "1px solid #f1f5f9", background: "#fff", maxHeight: "calc(100vh - 58px)", overflowY: "auto", boxShadow: "0 12px 24px rgba(0,0,0,0.08)" }}>
            <div style={{ maxWidth: 560, margin: "0 auto", padding: "8px 16px 20px" }}>
              <button onClick={() => go("home")} style={itemStyle(currentPage === "home")}>
                <span style={{ width: 24, textAlign: "center", fontSize: 17 }}>⌂</span>
                <span>Dashboard</span>
              </button>
              <button onClick={() => go("myboard")} style={itemStyle(currentPage === "myboard")}>
                <span style={{ width: 24, textAlign: "center", fontSize: 17 }}>🎯</span>
                <span style={{ flex: 1 }}>My Board</span>
                {boardBadge > 0 && (
                  <span style={{ background: "#ef4444", color: "#fff", borderRadius: 9, padding: "1px 7px", fontFamily: "'JetBrains Mono',monospace", fontSize: 10, fontWeight: 700 }}>{boardBadge}</span>
                )}
              </button>

              {groups.map(g => (
                <div key={g.title} style={{ marginTop: 12 }}>
                  <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: "#94a3b8", padding: "6px 10px" }}>{g.title}</div>
                  {g.items.map(c => (
                    <button key={c.id} onClick={() => go(c.id)} style={itemStyle(currentPage === c.id)}>
                      <span style={{ width: 24, textAlign: "center", fontSize: 17, color: c.accent }}>{c.icon}</span>
                      <span>{c.label}</span>
                    </button>
                  ))}
                </div>
              ))}

              <div style={{ borderTop: "1px solid #f1f5f9", marginTop: 14, paddingTop: 8 }}>
                {isAdmin && (
                  <button onClick={() => go("admin")} style={itemStyle(currentPage === "admin")}>
                    <span style={{ width: 24, textAlign: "center", fontSize: 17 }}>⚙</span>
                    <span>Admin Panel</span>
                  </button>
                )}
                <button onClick={() => { onLogout(); setMenuOpen(false); }}
                  style={{ ...itemStyle(false), color: "#dc2626" }}>
                  <span style={{ width: 24 }} />
                  <span>Sign out</span>
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </nav>
  );
}

export default NavBar;
      
