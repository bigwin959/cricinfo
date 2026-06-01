import { Settings, Shield, Search } from "lucide-react";

export default function Navbar({ settings, isAdmin, setIsAdmin, publicTab, setPublicTab }) {
  const hasCustomLogo = settings.logoUrl && settings.logoUrl.trim() !== "";

  const navLinks = [
    { id: "news", label: "LATEST NEWS" },
    { id: "matches", label: "SCHEDULED MATCHES" },
    { id: "featured", label: "FEATURED" },
    { id: "analytics", label: "ANALYTICS" },
    { id: "teams", label: "TEAMS" },
  ];

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        width: "100%",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
        background: "rgba(10, 14, 22, 0.95)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 24px",
          height: 64,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* ── Logo ── */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            cursor: "pointer",
          }}
          onClick={() => { if (setPublicTab) setPublicTab("matches"); }}
        >
          {hasCustomLogo ? (
            <img
              src={settings.logoUrl}
              alt="Logo"
              style={{ height: 32, width: "auto", objectFit: "contain", borderRadius: 6 }}
              onError={(e) => { e.target.style.display = "none"; }}
            />
          ) : (
            <span style={{ fontSize: 24 }}>{settings.logoIcon || "🏏"}</span>
          )}
          <span
            style={{
              fontFamily: "Outfit, sans-serif",
              fontWeight: 900,
              fontSize: 20,
              color: "#fff",
              letterSpacing: "-0.02em",
            }}
          >
            {settings.logoText || settings.title || "CRICKET PULSE"}
          </span>
        </div>

        {/* ── Nav Links (Center) ── */}
        {!isAdmin && (
          <nav
            style={{
              display: "flex",
              alignItems: "center",
              gap: 0,
            }}
          >
            {navLinks.map((link) => {
              const isActive =
                (link.id === "matches" && publicTab === "matches") ||
                (link.id === "news" && publicTab === "news");
              // For items that don't map to a tab, just highlight if matches
              const isClickable = link.id === "matches" || link.id === "news";

              return (
                <button
                  key={link.id}
                  onClick={() => {
                    if (link.id === "matches") setPublicTab("matches");
                    if (link.id === "news") setPublicTab("news");
                    // featured/analytics/teams could map to matches for now
                    if (!isClickable) setPublicTab("matches");
                  }}
                  style={{
                    background: "none",
                    border: "none",
                    padding: "8px 16px",
                    fontSize: 13,
                    fontWeight: 600,
                    color: isActive ? "#22c55e" : "#94a3b8",
                    cursor: "pointer",
                    fontFamily: "Inter, sans-serif",
                    letterSpacing: "0.02em",
                    transition: "color 0.2s",
                    whiteSpace: "nowrap",
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) e.target.style.color = "#fff";
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) e.target.style.color = "#94a3b8";
                  }}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>
        )}

        {/* Admin mode indicator */}
        {isAdmin && (
          <span
            style={{
              fontSize: 12,
              color: "#22c55e",
              fontWeight: 700,
              fontFamily: "Outfit, sans-serif",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
            }}
          >
            ● ADMIN MODE
          </span>
        )}

        {/* ── Right: Search + Admin Toggle ── */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          {/* Search icon */}
          {!isAdmin && (
            <button
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 6,
                color: "#94a3b8",
                fontSize: 13,
                fontWeight: 600,
                padding: "6px 0",
              }}
            >
              <Search style={{ width: 16, height: 16 }} />
              <span>SEARCH</span>
            </button>
          )}

          {/* Admin toggle */}
          <button
            onClick={() => setIsAdmin(!isAdmin)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              padding: "7px 14px",
              borderRadius: 8,
              fontSize: 12,
              fontWeight: 700,
              cursor: "pointer",
              fontFamily: "Outfit, sans-serif",
              border: isAdmin
                ? "1px solid rgba(34,197,94,0.3)"
                : "1px solid rgba(255,255,255,0.12)",
              background: isAdmin
                ? "rgba(34,197,94,0.1)"
                : "rgba(255,255,255,0.04)",
              color: isAdmin ? "#22c55e" : "#94a3b8",
              transition: "all 0.2s",
            }}
          >
            {isAdmin ? (
              <>
                <Shield style={{ width: 14, height: 14 }} />
                Exit Admin
              </>
            ) : (
              <>
                <Settings style={{ width: 14, height: 14 }} />
                Admin
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
