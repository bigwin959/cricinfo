import { useState, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import LiveMatch from "./components/LiveMatch";
import NewsSection from "./components/NewsSection";
import NewsDetail from "./components/NewsDetail";
// FootageSection and PlayerSpotlight removed — matches page now shows only scheduled matches
import AdminPanel from "./components/AdminPanel";
import { api } from "./services/api";
import { RefreshCw, ShieldAlert } from "lucide-react";

export default function App() {
  const [data, setData] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [publicTab, setPublicTab] = useState("news");
  const [activeLeague, setActiveLeague] = useState("border-gavaskar");
  const location = useLocation();

  useEffect(() => {
    async function loadData() {
      try {
        const result = await api.getData();
        setData(result);
      } catch (err) {
        console.error("Failed to load cricinfo dataset", err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);
  // Adjust state during render when location changes, avoiding cascading render warnings
  const [prevLocation, setPrevLocation] = useState(location);
  if (location !== prevLocation) {
    setPrevLocation(location);
    if (location.pathname === "/" && location.state?.fromNews) {
      setPublicTab("news");
    }
  }

  const handleSaveData = async (updatedData) => {
    try {
      setData(updatedData);
      const success = await api.saveData(updatedData);
      return success;
    } catch (e) {
      console.error("Save error", e);
      return false;
    }
  };

  if (loading) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <RefreshCw style={{ width: 36, height: 36, color: "#22c55e", animation: "spin 1s linear infinite", marginBottom: 16 }} />
        <span style={{ fontSize: 12, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.1em" }}>
          Loading CricInfo Database...
        </span>
      </div>
    );
  }

  const adminDataModel = { ...data, fetchMatchesByDate: api.fetchMatchesByDate };

  const getFilteredMatch = () => {
    if (activeLeague === "border-gavaskar") return data.liveMatch;
    if (activeLeague === "ipl") {
      return {
        team1: "IPL Super Giants", team1Short: "ISG", team1Color: "#3B82F6",
        team1Score: "214/4 (20.0 Overs)",
        team2: "Chennai Gladiators", team2Short: "CG", team2Color: "#FBBF24",
        team2Score: "198/8 (20.0 Overs)",
        status: "IPL FINAL - ISG WON BY 16 RUNS",
        venue: "Narendra Modi Stadium, Ahmedabad",
        description: "IPL 2026 Grand Finale. A spectacular opening partnership of 124 runs set up the Super Giants' massive total.",
        ctaText: "Watch IPL Highlights", ctaUrl: "https://www.iplt20.com/"
      };
    }
    if (activeLeague === "champions-trophy") {
      return {
        team1: "Pakistan", team1Short: "PAK", team1Color: "#059669",
        team1Score: "284/9 (50.0 Overs)",
        team2: "England", team2Short: "ENG", team2Color: "#EF4444",
        team2Score: "285/4 (44.2 Overs)",
        status: "ENG WON BY 6 WICKETS",
        venue: "Gaddafi Stadium, Lahore",
        description: "ICC Champions Trophy 2026 Group Stage. England's top order chases down Pakistan's competitive 284 with ease.",
        ctaText: "Watch Match Footage", ctaUrl: "https://www.icc-cricket.com/"
      };
    }
    if (activeLeague === "ashes") {
      return {
        team1: "England", team1Short: "ENG", team1Color: "#EF4444",
        team1Score: "420 & 210/3 (54.0 Overs)",
        team2: "Australia", team2Short: "AUS", team2Color: "#F59E0B",
        team2Score: "380 & 248 (All Out)",
        status: "ENG NEED 118 RUNS TO WIN",
        venue: "Lord's Cricket Ground, London",
        description: "The Ashes Test Series • 2nd Test. England anchors the run-chase on Day 5 at Lord's.",
        ctaText: "Watch Test Replay", ctaUrl: "https://www.ecb.co.uk/"
      };
    }
    return data.liveMatch;
  };

  const leagues = [
    { id: "border-gavaskar", label: "Border-Gavaskar" },
    { id: "ipl", label: "IPL 2026" },
    { id: "champions-trophy", label: "Champions Trophy" },
    { id: "ashes", label: "The Ashes" }
  ];

  const homePageElement = (
    <>
      {/* Admin banner */}
      {isAdmin && (
        <div style={{
          marginBottom: 24, padding: 16, borderRadius: 12,
          border: "1px solid rgba(34,197,94,0.2)", background: "rgba(34,197,94,0.05)",
          display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <ShieldAlert style={{ width: 16, height: 16, color: "#22c55e" }} />
            <span style={{ fontSize: 12, color: "#86efac", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em" }}>
              Live Editor Active
            </span>
          </div>
          <span style={{ fontSize: 10, color: "#64748b" }}>Changes reflect in preview immediately.</span>
        </div>
      )}

      {/* Content */}
      {isAdmin ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
          <LiveMatch match={data.liveMatch} settings={data.settings} />
          <AdminPanel data={adminDataModel} onSave={handleSaveData} />
        </div>
      ) : (
        <>
          {publicTab === "matches" ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
              {/* League selector bar */}
              <div style={{
                background: "rgba(15, 20, 30, 0.6)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 12,
                padding: "14px 20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 16,
                flexWrap: "wrap",
              }}>
                <span style={{ fontSize: 11, color: "#64748b", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em" }}>
                  Select League
                </span>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {leagues.map((leg) => (
                    <button
                      key={leg.id}
                      onClick={() => setActiveLeague(leg.id)}
                      style={{
                        padding: "6px 14px",
                        borderRadius: 8,
                        fontSize: 12,
                        fontWeight: 600,
                        cursor: "pointer",
                        fontFamily: "Inter, sans-serif",
                        border: activeLeague === leg.id
                          ? "1px solid rgba(34,197,94,0.3)"
                          : "1px solid rgba(255,255,255,0.08)",
                        background: activeLeague === leg.id
                          ? "rgba(34,197,94,0.12)"
                          : "rgba(255,255,255,0.03)",
                        color: activeLeague === leg.id ? "#22c55e" : "#94a3b8",
                        transition: "all 0.2s",
                      }}
                    >
                      {leg.label}
                    </button>
                  ))}
                </div>
              </div>

              <LiveMatch match={getFilteredMatch()} settings={data.settings} />
            </div>
          ) : (
            <div>
              {data.news && data.news.length > 0 && (
                <NewsSection newsList={data.news} />
              )}
            </div>
          )}
        </>
      )}
    </>
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>

      {/* Navbar (with integrated nav links) */}
      <Navbar
        settings={data.settings}
        isAdmin={isAdmin}
        setIsAdmin={setIsAdmin}
        publicTab={publicTab}
        setPublicTab={setPublicTab}
      />

      {/* Main Content */}
      <main style={{ flex: 1, maxWidth: 1200, width: "100%", margin: "0 auto", padding: "32px 24px" }}>
        <Routes>
          <Route path="/" element={homePageElement} />
          <Route path="/news/:slug" element={<NewsDetail newsList={data.news} />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer style={{
        borderTop: "1px solid rgba(255,255,255,0.06)",
        padding: "28px 0",
        marginTop: 48,
        background: "rgba(8,12,20,0.5)",
      }}>
        <div style={{
          maxWidth: 1200, margin: "0 auto", padding: "0 24px",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          fontSize: 12, color: "#475569",
        }}>
          <span>© 2026 CricInfo Premium. All rights reserved.</span>
          <div style={{ display: "flex", gap: 24 }}>
            <a href="#privacy" style={{ color: "#475569", textDecoration: "none" }}>Privacy</a>
            <a href="#terms" style={{ color: "#475569", textDecoration: "none" }}>Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
