interface Props {
  userName: string;
  onNavigate: (page: string) => void;
  isAdmin: boolean;
}

// Home is intentionally light now: all sections live in the burger menu (NavBar).
// The big placeholder below is reserved for the upcoming Indian Heritage design.
export default function DashboardHome({ userName }: Props) {
  return (
    <div style={{ minHeight: "100vh", background: "#f8fafc", paddingTop: 58 }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 20px 80px" }}>
        <div style={{ marginBottom: 36 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#8b5cf6", animation: "pulseDot 2s infinite" }} />
            <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: "#64748b", letterSpacing: "0.1em", textTransform: "uppercase" }}>
              Welcome back, {userName}
            </span>
          </div>
        </div>

        {/* Placeholder for the Indian Heritage design */}
        <div style={{ border: "2px dashed #cbd5e1", borderRadius: 18, padding: "56px 24px", textAlign: "center", background: "#fff" }}>
          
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
