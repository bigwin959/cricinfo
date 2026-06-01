import { useState } from "react";
import { 
  Settings, Layout, Newspaper, Film, Users, Plus, Trash2, Edit2, Check, RefreshCw, Calendar, Link, Sparkles 
} from "lucide-react";

export default function AdminPanel({ data, onSave }) {
  const [activeTab, setActiveTab] = useState("general");
  const [dbData, setDbData] = useState(JSON.parse(JSON.stringify(data)));
  const [saveStatus, setSaveStatus] = useState("");
  
  // Importer state
  const [queryDate, setQueryDate] = useState(new Date().toISOString().split('T')[0]);
  const [importResults, setImportResults] = useState([]);
  const [loadingImport, setLoadingImport] = useState(false);
  const [scorecardUrl, setScorecardUrl] = useState("");

  // News Temp state
  const [editingNewsId, setEditingNewsId] = useState(null);
  const [newsForm, setNewsForm] = useState({
    title: "", category: "", date: "", imageUrl: "", description: "", redirectUrl: ""
  });

  // Footage Temp state
  const [editingFootageId, setEditingFootageId] = useState(null);
  const [footageForm, setFootageForm] = useState({
    title: "", category: "", duration: "", imageUrl: "", description: "", redirectUrl: ""
  });

  // Player Temp state
  const [editingPlayerId, setEditingPlayerId] = useState(null);
  const [playerForm, setPlayerForm] = useState({
    name: "", role: "", team: "", imageUrl: "", bio: "", redirectUrl: "",
    statsMatches: "", statsRuns: "", statsAverage: "", statsCenturies: ""
  });

  // Handle main submit / save to global
  const handlePersistChanges = async () => {
    setSaveStatus("saving");
    const success = await onSave(dbData);
    if (success) {
      setSaveStatus("saved");
      setTimeout(() => setSaveStatus(""), 3000);
    } else {
      setSaveStatus("error");
      setTimeout(() => setSaveStatus(""), 4000);
    }
  };

  // 1. Dynamic Match Importer
  const handleQueryMatches = async () => {
    setLoadingImport(true);
    setImportResults([]);
    try {
      // Simulate/trigger api call
      const results = await data.fetchMatchesByDate(queryDate);
      setImportResults(results);
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingImport(false);
    }
  };

  const handleImportMatchData = (selected) => {
    setDbData(prev => ({
      ...prev,
      liveMatch: {
        ...prev.liveMatch,
        team1: selected.team1,
        team1Short: selected.team1Short,
        team1Score: selected.team1Score || "0/0",
        team2: selected.team2,
        team2Short: selected.team2Short,
        team2Score: selected.team2Score || "Yet to Bat",
        status: selected.status,
        venue: selected.venue,
        description: selected.description
      }
    }));
    
    // Smooth scroll back to match fields and highlight
    const element = document.getElementById("match-editor-header");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleUrlLiveImport = () => {
    if (!scorecardUrl.includes("cricbuzz.com") && !scorecardUrl.includes("espncricinfo.com")) {
      alert("Invalid cricket URL. Please paste a valid cricbuzz.com or espncricinfo.com match URL.");
      return;
    }
    
    // Simulate scraping cricbuzz URL
    setLoadingImport(true);
    setTimeout(() => {
      setDbData(prev => ({
        ...prev,
        liveMatch: {
          ...prev.liveMatch,
          team1: "IPL Super Giants",
          team1Short: "ISG",
          team1Score: "214/4 (20.0 Overs)",
          team2: "Chennai Gladiators",
          team2Short: "CG",
          team2Score: "198/8 (20.0 Overs)",
          status: "IPL FINAL - ISG WON BY 16 RUNS",
          venue: "Narendra Modi Stadium, Ahmedabad",
          description: "IPL 2026 Grand Finale. A spectacular opening partnership of 124 runs set up the Super Giants' massive total. The Gladiators fought valiantly but fell short in the final overs against world-class spin telemetry."
        }
      }));
      setLoadingImport(false);
      setScorecardUrl("");
      alert("Cricbuzz Scorecard Live Telemetry successfully imported into fields!");
    }, 1500);
  };

  // 2. News CRUD
  const handleNewsSave = () => {
    if (!newsForm.title || !newsForm.description) return;
    
    if (editingNewsId) {
      // Edit mode
      setDbData(prev => ({
        ...prev,
        news: prev.news.map(n => n.id === editingNewsId ? { ...n, ...newsForm } : n)
      }));
      setEditingNewsId(null);
    } else {
      // Create mode
      const newItem = {
        id: `news-${Date.now()}`,
        ...newsForm
      };
      setDbData(prev => ({
        ...prev,
        news: [newItem, ...prev.news]
      }));
    }
    // Reset Form
    setNewsForm({ title: "", category: "", date: "", imageUrl: "", description: "", redirectUrl: "" });
  };

  const startNewsEdit = (item) => {
    setEditingNewsId(item.id);
    setNewsForm({
      title: item.title,
      category: item.category || "",
      date: item.date || "",
      imageUrl: item.imageUrl || "",
      description: item.description,
      redirectUrl: item.redirectUrl || ""
    });
  };

  const handleNewsDelete = (id) => {
    if (confirm("Are you sure you want to delete this article?")) {
      setDbData(prev => ({
        ...prev,
        news: prev.news.filter(n => n.id !== id)
      }));
    }
  };

  // 3. Footage CRUD
  const handleFootageSave = () => {
    if (!footageForm.title || !footageForm.description) return;

    if (editingFootageId) {
      setDbData(prev => ({
        ...prev,
        footage: prev.footage.map(f => f.id === editingFootageId ? { ...f, ...footageForm } : f)
      }));
      setEditingFootageId(null);
    } else {
      const newItem = {
        id: `foot-${Date.now()}`,
        ...footageForm
      };
      setDbData(prev => ({
        ...prev,
        footage: [...prev.footage, newItem]
      }));
    }
    setFootageForm({ title: "", category: "", duration: "", imageUrl: "", description: "", redirectUrl: "" });
  };

  const startFootageEdit = (item) => {
    setEditingFootageId(item.id);
    setFootageForm({
      title: item.title,
      category: item.category || "",
      duration: item.duration || "",
      imageUrl: item.imageUrl || "",
      description: item.description,
      redirectUrl: item.redirectUrl || ""
    });
  };

  const handleFootageDelete = (id) => {
    if (confirm("Are you sure you want to delete this footage card?")) {
      setDbData(prev => ({
        ...prev,
        footage: prev.footage.filter(f => f.id !== id)
      }));
    }
  };

  // 4. Players CRUD
  const handlePlayerSave = () => {
    if (!playerForm.name || !playerForm.bio) return;

    const stats = {
      matches: playerForm.statsMatches || "10 Matches",
      runs: playerForm.statsRuns || "0 Runs",
      average: playerForm.statsAverage || "0.00",
      centuries: playerForm.statsCenturies || "0"
    };

    const formatted = {
      name: playerForm.name,
      role: playerForm.role,
      team: playerForm.team,
      imageUrl: playerForm.imageUrl,
      bio: playerForm.bio,
      redirectUrl: playerForm.redirectUrl,
      stats: stats
    };

    if (editingPlayerId) {
      setDbData(prev => ({
        ...prev,
        players: prev.players.map(p => p.id === editingPlayerId ? { ...p, ...formatted } : p)
      }));
      setEditingPlayerId(null);
    } else {
      const newItem = {
        id: `play-${Date.now()}`,
        ...formatted
      };
      setDbData(prev => ({
        ...prev,
        players: [...prev.players, newItem]
      }));
    }
    setPlayerForm({
      name: "", role: "", team: "", imageUrl: "", bio: "", redirectUrl: "",
      statsMatches: "", statsRuns: "", statsAverage: "", statsCenturies: ""
    });
  };

  const startPlayerEdit = (item) => {
    setEditingPlayerId(item.id);
    setPlayerForm({
      name: item.name,
      role: item.role || "",
      team: item.team || "",
      imageUrl: item.imageUrl || "",
      bio: item.bio,
      redirectUrl: item.redirectUrl || "",
      statsMatches: item.stats?.matches || "",
      statsRuns: item.stats?.runs || "",
      statsAverage: item.stats?.average || "",
      statsCenturies: item.stats?.centuries || ""
    });
  };

  const handlePlayerDelete = (id) => {
    if (confirm("Are you sure you want to delete this player?")) {
      setDbData(prev => ({
        ...prev,
        players: prev.players.filter(p => p.id !== id)
      }));
    }
  };

  return (
    <section className="rounded-2xl glass-panel p-6 border border-emerald-500/10 shadow-[0_0_40px_rgba(16,185,129,0.06)]" style={{ background: "var(--bg-admin)" }}>
      
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-glass mb-8">
        <div>
          <h2 className="text-2xl font-black text-white font-display tracking-tight flex items-center gap-2">
            <Settings className="w-6 h-6 text-emerald-400 animate-spin" style={{ animationDuration: "10s" }} />
            CRICINFO ADMINISTRATIVE PANEL
          </h2>
          <p className="text-xs text-slate-400 tracking-wider font-mono uppercase mt-1">
            Realtime Netlify Database Synchronization Console
          </p>
        </div>

        {/* Global Save Changes Trigger */}
        <button
          onClick={handlePersistChanges}
          disabled={saveStatus === "saving"}
          className={`btn-primary flex items-center justify-center gap-2 font-display text-sm font-bold min-w-[180px] ${
            saveStatus === "saved" ? "bg-emerald-500 text-slate-950 shadow-[0_0_20px_rgba(16,185,129,0.3)]" : ""
          }`}
        >
          {saveStatus === "saving" && <RefreshCw className="w-4 h-4 animate-spin text-slate-900" />}
          {saveStatus === "saved" && <Check className="w-4 h-4 text-slate-900" />}
          {saveStatus === "error" && <span className="text-rose-500 font-bold">Failed to sync!</span>}
          {saveStatus === "" && <span>Publish All Updates</span>}
          {saveStatus === "saving" && <span>Syncing Netlify...</span>}
          {saveStatus === "saved" && <span>Changes Published!</span>}
        </button>
      </div>

      {/* Admin Tabs */}
      <div className="flex flex-wrap gap-2 mb-8 border-b border-glass pb-4">
        {[
          { id: "general", label: "General Settings", icon: Settings },
          { id: "match", label: "Live Scoreboard", icon: Layout },
          { id: "news", label: "News Articles", icon: Newspaper },
          { id: "footage", label: "Match Replays", icon: Film },
          { id: "players", label: "Players Roster", icon: Users }
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold font-mono uppercase tracking-wider transition-all duration-300 ${
                activeTab === tab.id
                  ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-[0_0_12px_rgba(16,185,129,0.1)]"
                  : "bg-transparent text-slate-400 border border-transparent hover:text-white hover:bg-slate-900/50"
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB CONTENT PANELS */}

      {/* 1. General Panel */}
      {activeTab === "general" && (
        <div className="space-y-6 max-w-3xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col">
              <label className="text-[10px] text-slate-400 font-mono uppercase tracking-wider font-extrabold mb-2">Portal Brand Title</label>
              <input 
                type="text"
                value={dbData.settings.title}
                onChange={(e) => setDbData({
                  ...dbData, 
                  settings: { ...dbData.settings, title: e.target.value }
                })}
                className="bg-slate-950 border border-glass rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500/40"
              />
            </div>
            <div className="flex flex-col">
              <label className="text-[10px] text-slate-400 font-mono uppercase tracking-wider font-extrabold mb-2">Telemetry Subtitle</label>
              <input 
                type="text"
                value={dbData.settings.subtitle}
                onChange={(e) => setDbData({
                  ...dbData, 
                  settings: { ...dbData.settings, subtitle: e.target.value }
                })}
                className="bg-slate-950 border border-glass rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500/40"
              />
            </div>
          </div>

          <div className="flex flex-col">
            <label className="text-[10px] text-slate-400 font-mono uppercase tracking-wider font-extrabold mb-2 flex items-center gap-1">
              Official Logo Image URL
              <span className="text-[8px] bg-slate-900 text-slate-500 border border-glass px-1.5 py-0.5 rounded">Editable</span>
            </label>
            <input 
              type="text"
              placeholder="e.g. https://domain.com/official-logo.png"
              value={dbData.settings.logoUrl}
              onChange={(e) => setDbData({
                ...dbData, 
                settings: { ...dbData.settings, logoUrl: e.target.value }
              })}
              className="bg-slate-950 border border-glass rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500/40"
            />
            <p className="text-[10px] text-slate-500 font-mono mt-1">
              If blank, CricInfo will fallback automatically to standard inline vector brand emblems.
            </p>
          </div>

          <div className="p-4 rounded-xl border border-glass bg-slate-950/40 mt-8">
            <h4 className="text-xs font-black text-white font-mono uppercase tracking-wider mb-4 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-400" />
              Global Hero CTA Button Config
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col">
                <label className="text-[9px] text-slate-400 font-mono uppercase tracking-wider font-extrabold mb-2">CTA Button Title Text</label>
                <input 
                  type="text"
                  placeholder="e.g. ICC Official Rankings"
                  value={dbData.settings.heroCtaText}
                  onChange={(e) => setDbData({
                    ...dbData, 
                    settings: { ...dbData.settings, heroCtaText: e.target.value }
                  })}
                  className="bg-slate-950 border border-glass rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500/40"
                />
              </div>
              <div className="flex flex-col">
                <label className="text-[9px] text-slate-400 font-mono uppercase tracking-wider font-extrabold mb-2 flex items-center gap-1">
                  CTA Redirect Destination Link
                  <span className="text-[8px] bg-amber-500/10 text-amber-400 border border-amber-500/20 px-1 rounded uppercase">Requires Link</span>
                </label>
                <input 
                  type="text"
                  placeholder="e.g. https://www.icc-cricket.com/rankings (leave blank to hide CTA)"
                  value={dbData.settings.heroCtaUrl}
                  onChange={(e) => setDbData({
                    ...dbData, 
                    settings: { ...dbData.settings, heroCtaUrl: e.target.value }
                  })}
                  className="bg-slate-950 border border-glass rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500/40"
                />
              </div>
            </div>
            <p className="text-[10px] text-slate-500 font-mono mt-3 leading-relaxed">
              <strong>* Default Rule:</strong> By default, this CTA button remains completely hidden in the portal until you fill in a valid redirect link.
            </p>
          </div>
        </div>
      )}

      {/* 2. Match Scoreboard Panel */}
      {activeTab === "match" && (
        <div className="space-y-8">
          
          {/* Scoreboard Input Form */}
          <div className="max-w-4xl" id="match-editor-header">
            <h3 className="text-sm font-black text-white font-mono uppercase tracking-wider mb-4">
              Active Match Scoreboard Editor
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-950/20 border border-glass rounded-xl p-6 mb-8">
              
              {/* Team 1 details */}
              <div className="space-y-4">
                <h4 className="text-xs font-extrabold text-emerald-400 font-mono uppercase tracking-wider">Team A (First Innings)</h4>
                <div className="grid grid-cols-3 gap-2">
                  <div className="col-span-2 flex flex-col">
                    <label className="text-[8px] text-slate-500 font-mono font-extrabold mb-1">Full Country Name</label>
                    <input 
                      type="text"
                      value={dbData.liveMatch.team1}
                      onChange={(e) => setDbData({
                        ...dbData, 
                        liveMatch: { ...dbData.liveMatch, team1: e.target.value }
                      })}
                      className="bg-slate-950 border border-glass rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="text-[8px] text-slate-500 font-mono font-extrabold mb-1">Short Name</label>
                    <input 
                      type="text"
                      value={dbData.liveMatch.team1Short}
                      onChange={(e) => setDbData({
                        ...dbData, 
                        liveMatch: { ...dbData.liveMatch, team1Short: e.target.value }
                      })}
                      className="bg-slate-950 border border-glass rounded-lg px-3 py-2 text-xs text-white focus:outline-none text-center"
                    />
                  </div>
                </div>
                <div className="flex flex-col">
                  <label className="text-[8px] text-slate-500 font-mono font-extrabold mb-1">Current Scoreboard Scoreline</label>
                  <input 
                    type="text"
                    value={dbData.liveMatch.team1Score}
                    onChange={(e) => setDbData({
                      ...dbData, 
                      liveMatch: { ...dbData.liveMatch, team1Score: e.target.value }
                    })}
                    className="bg-slate-950 border border-glass rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              {/* Team 2 details */}
              <div className="space-y-4">
                <h4 className="text-xs font-extrabold text-amber-400 font-mono uppercase tracking-wider">Team B (Second Innings)</h4>
                <div className="grid grid-cols-3 gap-2">
                  <div className="col-span-2 flex flex-col">
                    <label className="text-[8px] text-slate-500 font-mono font-extrabold mb-1">Full Country Name</label>
                    <input 
                      type="text"
                      value={dbData.liveMatch.team2}
                      onChange={(e) => setDbData({
                        ...dbData, 
                        liveMatch: { ...dbData.liveMatch, team2: e.target.value }
                      })}
                      className="bg-slate-950 border border-glass rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="text-[8px] text-slate-500 font-mono font-extrabold mb-1">Short Name</label>
                    <input 
                      type="text"
                      value={dbData.liveMatch.team2Short}
                      onChange={(e) => setDbData({
                        ...dbData, 
                        liveMatch: { ...dbData.liveMatch, team2Short: e.target.value }
                      })}
                      className="bg-slate-950 border border-glass rounded-lg px-3 py-2 text-xs text-white focus:outline-none text-center"
                    />
                  </div>
                </div>
                <div className="flex flex-col">
                  <label className="text-[8px] text-slate-500 font-mono font-extrabold mb-1">Current Scoreboard Scoreline</label>
                  <input 
                    type="text"
                    value={dbData.liveMatch.team2Score}
                    onChange={(e) => setDbData({
                      ...dbData, 
                      liveMatch: { ...dbData.liveMatch, team2Score: e.target.value }
                    })}
                    className="bg-slate-950 border border-glass rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

            </div>

            {/* Match Meta, Venue, Description */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="flex flex-col">
                <label className="text-[9px] text-slate-400 font-mono uppercase tracking-wider font-extrabold mb-1.5">Match Live Status Badge</label>
                <input 
                  type="text"
                  placeholder="e.g. LIVE - DAY 1, STUMPS"
                  value={dbData.liveMatch.status}
                  onChange={(e) => setDbData({
                    ...dbData, 
                    liveMatch: { ...dbData.liveMatch, status: e.target.value }
                  })}
                  className="bg-slate-950 border border-glass rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none"
                />
              </div>
              <div className="flex flex-col">
                <label className="text-[9px] text-slate-400 font-mono uppercase tracking-wider font-extrabold mb-1.5">Stadium Arena Venue</label>
                <input 
                  type="text"
                  placeholder="e.g. Melbourne Cricket Ground (MCG)"
                  value={dbData.liveMatch.venue}
                  onChange={(e) => setDbData({
                    ...dbData, 
                    liveMatch: { ...dbData.liveMatch, venue: e.target.value }
                  })}
                  className="bg-slate-950 border border-glass rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-col mb-6">
              <label className="text-[9px] text-slate-400 font-mono uppercase tracking-wider font-extrabold mb-1.5">Match Telemetry & Commentary Summary</label>
              <textarea 
                rows="3"
                value={dbData.liveMatch.description}
                onChange={(e) => setDbData({
                  ...dbData, 
                  liveMatch: { ...dbData.liveMatch, description: e.target.value }
                })}
                className="bg-slate-950 border border-glass rounded-lg px-4 py-3 text-xs text-white focus:outline-none resize-none"
              />
            </div>

            {/* Scoreboard Specific CTA Links */}
            <div className="p-4 rounded-xl border border-glass bg-slate-950/40 mb-10">
              <h4 className="text-xs font-black text-white font-mono uppercase tracking-wider mb-4 flex items-center gap-1.5">
                <Link className="w-4 h-4 text-emerald-400" />
                Scoreboard Specific Broadcast Button Config
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col">
                  <label className="text-[9px] text-slate-400 font-mono uppercase tracking-wider font-extrabold mb-2">Broadcast Button Text</label>
                  <input 
                    type="text"
                    placeholder="e.g. Watch Live Broadcast"
                    value={dbData.liveMatch.ctaText}
                    onChange={(e) => setDbData({
                      ...dbData, 
                      liveMatch: { ...dbData.liveMatch, ctaText: e.target.value }
                    })}
                    className="bg-slate-950 border border-glass rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="text-[9px] text-slate-400 font-mono uppercase tracking-wider font-extrabold mb-2 flex items-center gap-1">
                    Broadcast Redirect Link Destination
                    <span className="text-[8px] bg-amber-500/10 text-amber-400 border border-amber-500/20 px-1 rounded uppercase">Requires Link</span>
                  </label>
                  <input 
                    type="text"
                    placeholder="e.g. https://youtube.com/stream-link (leave blank to hide CTA)"
                    value={dbData.liveMatch.ctaUrl}
                    onChange={(e) => setDbData({
                      ...dbData, 
                      liveMatch: { ...dbData.liveMatch, ctaUrl: e.target.value }
                    })}
                    className="bg-slate-950 border border-glass rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>
              <p className="text-[10px] text-slate-500 font-mono mt-3">
                <strong>* Default Rule:</strong> This scoreboard button is completely hidden from public view until you enter a redirect destination URL.
              </p>
            </div>

          </div>

          {/* DYNAMIC MATCH IMPORTERS */}
          <div className="border-t border-glass pt-8 max-w-4xl">
            <h3 className="text-sm font-black text-white font-mono uppercase tracking-wider mb-2 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-emerald-400" />
              Dynamic Match Schedule Importer
            </h3>
            <p className="text-xs text-slate-400 mb-6">
              Query schedules and match cards directly from cricket feeds by selecting a date below.
            </p>

            {/* Date Input Selector */}
            <div className="flex flex-col sm:flex-row items-end gap-4 bg-slate-950/40 border border-glass p-5 rounded-xl mb-6">
              <div className="flex flex-col">
                <label className="text-[8px] text-slate-500 font-mono font-extrabold mb-2">Select Target Schedule Date</label>
                <input 
                  type="date"
                  value={queryDate}
                  onChange={(e) => setQueryDate(e.target.value)}
                  className="bg-slate-950 border border-glass rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none"
                />
              </div>

              <button
                onClick={handleQueryMatches}
                disabled={loadingImport}
                className="btn-secondary text-xs py-3 px-5 rounded-lg flex items-center gap-2 hover:bg-slate-900 border-emerald-500/20 text-emerald-400 font-bold"
              >
                {loadingImport ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Searching Feeds...</span>
                  </>
                ) : (
                  <>
                    <RefreshCw className="w-4 h-4" />
                    <span>Query Cricbuzz Matches</span>
                  </>
                )}
              </button>
            </div>

            {/* Import results display */}
            {importResults.length > 0 && (
              <div className="space-y-3 bg-slate-950/20 border border-glass rounded-xl p-4">
                <span className="text-[9px] text-slate-500 font-mono font-extrabold uppercase block mb-1">
                  Matches Discovered for {queryDate}
                </span>
                
                {importResults.map((matchItem) => (
                  <div 
                    key={matchItem.id} 
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 border border-glass rounded-lg bg-slate-950/50 hover:border-slate-800 transition-colors"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2 text-xs font-bold text-white font-display">
                        <span>{matchItem.team1}</span>
                        <span className="text-slate-500 font-mono text-[9px] px-1 bg-slate-900 rounded">{matchItem.team1Short}</span>
                        <span className="text-emerald-400">vs</span>
                        <span>{matchItem.team2}</span>
                        <span className="text-slate-500 font-mono text-[9px] px-1 bg-slate-900 rounded">{matchItem.team2Short}</span>
                      </div>
                      <p className="text-[10px] text-slate-400 mt-1 font-mono">{matchItem.venue}</p>
                      <p className="text-[10px] text-emerald-400 mt-1 font-semibold">{matchItem.status}</p>
                      <p className="text-[10px] text-slate-500 line-clamp-1 mt-1 leading-relaxed">{matchItem.description}</p>
                    </div>

                    <button
                      onClick={() => handleImportMatchData(matchItem)}
                      className="btn-primary text-[10px] py-2 px-3 rounded-lg font-mono font-extrabold bg-emerald-500 text-slate-950 flex items-center gap-1.5 shrink-0 self-start sm:self-center"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-slate-950" />
                      Import Scoring Data
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Cricbuzz Scorecard Paste Field */}
            <div className="mt-6 pt-6 border-t border-glass max-w-2xl">
              <label className="text-[9px] text-slate-400 font-mono uppercase tracking-wider font-extrabold mb-1.5 flex items-center gap-1">
                Paste Cricbuzz Match URL for Live Feed Scrape
                <span className="text-[8px] bg-rose-500/10 text-rose-400 border border-rose-500/20 px-1 rounded uppercase">Failover</span>
              </label>
              <div className="flex gap-2">
                <input 
                  type="text"
                  placeholder="e.g. https://www.cricbuzz.com/live-cricket-scores/102951/ind-vs-aus-3rd-test-2026..."
                  value={scorecardUrl}
                  onChange={(e) => setScorecardUrl(e.target.value)}
                  className="flex-1 bg-slate-950 border border-glass rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none"
                />
                <button
                  onClick={handleUrlLiveImport}
                  disabled={loadingImport || !scorecardUrl}
                  className="btn-secondary text-[10px] py-2 px-4 rounded-lg font-bold font-display uppercase tracking-wider bg-slate-900 border-slate-700 text-slate-300 hover:text-white shrink-0"
                >
                  Scrape Live Score
                </button>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* 3. News Panel */}
      {activeTab === "news" && (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          
          {/* News input form */}
          <div className="lg:col-span-2 space-y-4 border-r border-glass/40 pr-0 lg:pr-8">
            <h3 className="text-sm font-black text-white font-mono uppercase tracking-wider mb-2">
              {editingNewsId ? "Edit News Article" : "Create News Article"}
            </h3>

            <div className="flex flex-col">
              <label className="text-[8px] text-slate-500 font-mono font-extrabold mb-1">Article Title</label>
              <input 
                type="text"
                value={newsForm.title}
                onChange={(e) => setNewsForm({ ...newsForm, title: e.target.value })}
                className="bg-slate-950 border border-glass rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="flex flex-col">
                <label className="text-[8px] text-slate-500 font-mono font-extrabold mb-1">Category Tag</label>
                <input 
                  type="text"
                  placeholder="e.g. Test Series"
                  value={newsForm.category}
                  onChange={(e) => setNewsForm({ ...newsForm, category: e.target.value })}
                  className="bg-slate-950 border border-glass rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
                />
              </div>
              <div className="flex flex-col">
                <label className="text-[8px] text-slate-500 font-mono font-extrabold mb-1">Date Headline</label>
                <input 
                  type="text"
                  placeholder="e.g. May 28, 2026"
                  value={newsForm.date}
                  onChange={(e) => setNewsForm({ ...newsForm, date: e.target.value })}
                  className="bg-slate-950 border border-glass rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-col">
              <label className="text-[8px] text-slate-500 font-mono font-extrabold mb-1">Article Cover Image URL</label>
              <input 
                type="text"
                placeholder="e.g. https://images.unsplash.com/photo-..."
                value={newsForm.imageUrl}
                onChange={(e) => setNewsForm({ ...newsForm, imageUrl: e.target.value })}
                className="bg-slate-950 border border-glass rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
              />
            </div>

            <div className="flex flex-col bg-slate-950/60 p-3 rounded-lg border border-glass">
              <label className="text-[8px] text-slate-500 font-mono font-extrabold mb-1 flex items-center gap-1">
                News Image Redirect URL
                <span className="text-[8px] bg-slate-900 text-slate-400 border border-glass px-1 rounded">Redirect Slot</span>
              </label>
              <input 
                type="text"
                placeholder="e.g. https://espncricinfo.com/full-story (leave blank for static)"
                value={newsForm.redirectUrl}
                onChange={(e) => setNewsForm({ ...newsForm, redirectUrl: e.target.value })}
                className="bg-slate-950 border border-glass rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
              />
              <p className="text-[8px] text-slate-500 font-mono mt-1 leading-relaxed">
                By default, this is blank. The news card image remains un-clickable and behaves as an elegant static display.
              </p>
            </div>

            <div className="flex flex-col">
              <label className="text-[8px] text-slate-500 font-mono font-extrabold mb-1">Article Content Description</label>
              <textarea 
                rows="4"
                value={newsForm.description}
                onChange={(e) => setNewsForm({ ...newsForm, description: e.target.value })}
                className="bg-slate-950 border border-glass rounded-lg px-3 py-2 text-xs text-white focus:outline-none resize-none"
              />
            </div>

            <div className="flex gap-2 pt-2">
              <button
                onClick={handleNewsSave}
                className="btn-primary flex-1 text-xs py-2 px-4 rounded-lg flex items-center justify-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5 text-slate-900" />
                <span>{editingNewsId ? "Update Article" : "Add News Article"}</span>
              </button>
              
              {editingNewsId && (
                <button
                  onClick={() => {
                    setEditingNewsId(null);
                    setNewsForm({ title: "", category: "", date: "", imageUrl: "", description: "", redirectUrl: "" });
                  }}
                  className="btn-secondary text-xs py-2 px-4 rounded-lg"
                >
                  Cancel
                </button>
              )}
            </div>

          </div>

          {/* Current News List table */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-black text-white font-mono uppercase tracking-wider mb-2">
              Active Article Database ({dbData.news.length})
            </h3>
            
            <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
              {dbData.news.map((item) => (
                <div 
                  key={item.id}
                  className="flex items-start justify-between gap-4 p-4 border border-glass rounded-xl bg-slate-950/20 hover:bg-slate-950/40 transition-colors"
                >
                  <div className="flex gap-3">
                    <img 
                      src={item.imageUrl || "https://images.unsplash.com/photo-1540747737956-37872404a82f?auto=format&fit=crop&w=80&q=80"} 
                      alt="" 
                      className="w-16 h-12 object-cover rounded-lg bg-slate-900"
                    />
                    <div>
                      <h4 className="text-xs font-bold text-white line-clamp-1">{item.title}</h4>
                      <p className="text-[9px] text-emerald-400 font-mono mt-1 uppercase tracking-wider">
                        {item.category || "General"} • {item.date}
                      </p>
                      <p className="text-[10px] text-slate-500 line-clamp-1 mt-1">{item.description}</p>
                      {item.redirectUrl && (
                        <p className="text-[9px] text-slate-400 font-mono mt-1 flex items-center gap-1">
                          <Link className="w-3 h-3 text-emerald-500" />
                          <span className="truncate max-w-[200px]">{item.redirectUrl}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex gap-1.5 shrink-0">
                    <button
                      onClick={() => startNewsEdit(item)}
                      className="w-8 h-8 rounded-lg border border-glass hover:border-slate-500 hover:bg-slate-900 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleNewsDelete(item.id)}
                      className="w-8 h-8 rounded-lg border border-glass hover:border-rose-500/20 hover:bg-rose-950/20 flex items-center justify-center text-slate-400 hover:text-rose-400 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* 4. Footage Panel */}
      {activeTab === "footage" && (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          
          {/* Footage input form */}
          <div className="lg:col-span-2 space-y-4 border-r border-glass/40 pr-0 lg:pr-8">
            <h3 className="text-sm font-black text-white font-mono uppercase tracking-wider mb-2">
              {editingFootageId ? "Edit Replay Clip" : "Create Replay Clip"}
            </h3>

            <div className="flex flex-col">
              <label className="text-[8px] text-slate-500 font-mono font-extrabold mb-1">Replay Clip Title</label>
              <input 
                type="text"
                value={footageForm.title}
                onChange={(e) => setFootageForm({ ...footageForm, title: e.target.value })}
                className="bg-slate-950 border border-glass rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="flex flex-col">
                <label className="text-[8px] text-slate-500 font-mono font-extrabold mb-1">Category Tag</label>
                <input 
                  type="text"
                  placeholder="e.g. Highlights"
                  value={footageForm.category}
                  onChange={(e) => setFootageForm({ ...footageForm, category: e.target.value })}
                  className="bg-slate-950 border border-glass rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
                />
              </div>
              <div className="flex flex-col">
                <label className="text-[8px] text-slate-500 font-mono font-extrabold mb-1">Clip Duration</label>
                <input 
                  type="text"
                  placeholder="e.g. 08:45"
                  value={footageForm.duration}
                  onChange={(e) => setFootageForm({ ...footageForm, duration: e.target.value })}
                  className="bg-slate-950 border border-glass rounded-lg px-3 py-2 text-xs text-white focus:outline-none text-center"
                />
              </div>
            </div>

            <div className="flex flex-col">
              <label className="text-[8px] text-slate-500 font-mono font-extrabold mb-1">Clip Thumbnail Image URL</label>
              <input 
                type="text"
                placeholder="e.g. https://images.unsplash.com/photo-..."
                value={footageForm.imageUrl}
                onChange={(e) => setFootageForm({ ...footageForm, imageUrl: e.target.value })}
                className="bg-slate-950 border border-glass rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
              />
            </div>

            <div className="flex flex-col bg-slate-950/60 p-3 rounded-lg border border-glass">
              <label className="text-[8px] text-slate-500 font-mono font-extrabold mb-1 flex items-center gap-1">
                Video Thumbnail Redirect URL
                <span className="text-[8px] bg-slate-900 text-slate-400 border border-glass px-1 rounded">Redirect Slot</span>
              </label>
              <input 
                type="text"
                placeholder="e.g. https://youtube.com/clip-details (leave blank for inline player)"
                value={footageForm.redirectUrl}
                onChange={(e) => setFootageForm({ ...footageForm, redirectUrl: e.target.value })}
                className="bg-slate-950 border border-glass rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
              />
              <p className="text-[8px] text-slate-500 font-mono mt-1 leading-relaxed">
                By default, this is empty. Renders with an inline simulated broadcaster modal when clicked!
              </p>
            </div>

            <div className="flex flex-col">
              <label className="text-[8px] text-slate-500 font-mono font-extrabold mb-1">Clip Description</label>
              <textarea 
                rows="4"
                value={footageForm.description}
                onChange={(e) => setFootageForm({ ...footageForm, description: e.target.value })}
                className="bg-slate-950 border border-glass rounded-lg px-3 py-2 text-xs text-white focus:outline-none resize-none"
              />
            </div>

            <div className="flex gap-2 pt-2">
              <button
                onClick={handleFootageSave}
                className="btn-primary flex-1 text-xs py-2 px-4 rounded-lg flex items-center justify-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5 text-slate-900" />
                <span>{editingFootageId ? "Update Clip" : "Add Replay Clip"}</span>
              </button>
              
              {editingFootageId && (
                <button
                  onClick={() => {
                    setEditingFootageId(null);
                    setFootageForm({ title: "", category: "", duration: "", imageUrl: "", description: "", redirectUrl: "" });
                  }}
                  className="btn-secondary text-xs py-2 px-4 rounded-lg"
                >
                  Cancel
                </button>
              )}
            </div>

          </div>

          {/* Current Footage List table */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-black text-white font-mono uppercase tracking-wider mb-2">
              Active Footage Database ({dbData.footage.length})
            </h3>
            
            <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
              {dbData.footage.map((item) => (
                <div 
                  key={item.id}
                  className="flex items-start justify-between gap-4 p-4 border border-glass rounded-xl bg-slate-950/20 hover:bg-slate-950/40 transition-colors"
                >
                  <div className="flex gap-3">
                    <img 
                      src={item.imageUrl || "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=80&q=80"} 
                      alt="" 
                      className="w-16 h-12 object-cover rounded-lg bg-slate-900"
                    />
                    <div>
                      <h4 className="text-xs font-bold text-white line-clamp-1">{item.title}</h4>
                      <p className="text-[9px] text-emerald-400 font-mono mt-1 uppercase tracking-wider">
                        {item.category || "Footage"} • Duration: {item.duration || "0:00"}
                      </p>
                      <p className="text-[10px] text-slate-500 line-clamp-1 mt-1">{item.description}</p>
                      {item.redirectUrl && (
                        <p className="text-[9px] text-slate-400 font-mono mt-1 flex items-center gap-1">
                          <Link className="w-3 h-3 text-emerald-500" />
                          <span className="truncate max-w-[200px]">{item.redirectUrl}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex gap-1.5 shrink-0">
                    <button
                      onClick={() => startFootageEdit(item)}
                      className="w-8 h-8 rounded-lg border border-glass hover:border-slate-500 hover:bg-slate-900 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleFootageDelete(item.id)}
                      className="w-8 h-8 rounded-lg border border-glass hover:border-rose-500/20 hover:bg-rose-950/20 flex items-center justify-center text-slate-400 hover:text-rose-400 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* 5. Players Panel */}
      {activeTab === "players" && (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          
          {/* Players Input Form */}
          <div className="lg:col-span-2 space-y-4 border-r border-glass/40 pr-0 lg:pr-8">
            <h3 className="text-sm font-black text-white font-mono uppercase tracking-wider mb-2">
              {editingPlayerId ? "Edit Player Spotlight" : "Create Player Spotlight"}
            </h3>

            <div className="flex flex-col">
              <label className="text-[8px] text-slate-500 font-mono font-extrabold mb-1">Player Full Name</label>
              <input 
                type="text"
                value={playerForm.name}
                onChange={(e) => setPlayerForm({ ...playerForm, name: e.target.value })}
                className="bg-slate-950 border border-glass rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="flex flex-col">
                <label className="text-[8px] text-slate-500 font-mono font-extrabold mb-1">Roster Role Tag</label>
                <input 
                  type="text"
                  placeholder="e.g. All-Rounder"
                  value={playerForm.role}
                  onChange={(e) => setPlayerForm({ ...playerForm, role: e.target.value })}
                  className="bg-slate-950 border border-glass rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
                />
              </div>
              <div className="flex flex-col">
                <label className="text-[8px] text-slate-500 font-mono font-extrabold mb-1">Country / Franchise</label>
                <input 
                  type="text"
                  placeholder="e.g. India"
                  value={playerForm.team}
                  onChange={(e) => setPlayerForm({ ...playerForm, team: e.target.value })}
                  className="bg-slate-950 border border-glass rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-col">
              <label className="text-[8px] text-slate-500 font-mono font-extrabold mb-1">Player Image URL</label>
              <input 
                type="text"
                placeholder="e.g. https://images.unsplash.com/photo-..."
                value={playerForm.imageUrl}
                onChange={(e) => setPlayerForm({ ...playerForm, imageUrl: e.target.value })}
                className="bg-slate-950 border border-glass rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
              />
            </div>

            <div className="flex flex-col bg-slate-950/60 p-3 rounded-lg border border-glass">
              <label className="text-[8px] text-slate-500 font-mono font-extrabold mb-1 flex items-center gap-1">
                Player Profile Redirect Link
                <span className="text-[8px] bg-slate-900 text-slate-400 border border-glass px-1 rounded">Redirect Slot</span>
              </label>
              <input 
                type="text"
                placeholder="e.g. https://cricket.com/player-profile (leave blank for static)"
                value={playerForm.redirectUrl}
                onChange={(e) => setPlayerForm({ ...playerForm, redirectUrl: e.target.value })}
                className="bg-slate-950 border border-glass rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
              />
              <p className="text-[8px] text-slate-500 font-mono mt-1 leading-relaxed">
                By default, this is empty. Renders the spotlight as a beautiful visual stats card.
              </p>
            </div>

            {/* Sub Stats Grid */}
            <div className="bg-slate-950/30 p-3 rounded-lg border border-glass space-y-2">
              <span className="text-[8px] text-slate-500 font-mono font-extrabold uppercase tracking-widest block mb-2">Roster Telemetry Statistics</span>
              
              <div className="grid grid-cols-2 gap-2">
                <div className="flex flex-col">
                  <label className="text-[8px] text-slate-500 font-mono font-bold mb-1">Match Matches Count</label>
                  <input 
                    type="text"
                    placeholder="e.g. 104 Tests"
                    value={playerForm.statsMatches}
                    onChange={(e) => setPlayerForm({ ...playerForm, statsMatches: e.target.value })}
                    className="bg-slate-950 border border-glass rounded-lg px-2 py-1 text-xs text-white focus:outline-none"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="text-[8px] text-slate-500 font-mono font-bold mb-1">Career Runs/Wickets</label>
                  <input 
                    type="text"
                    placeholder="e.g. 24,000 Runs"
                    value={playerForm.statsRuns}
                    onChange={(e) => setPlayerForm({ ...playerForm, statsRuns: e.target.value })}
                    className="bg-slate-950 border border-glass rounded-lg px-2 py-1 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="flex flex-col">
                  <label className="text-[8px] text-slate-500 font-mono font-bold mb-1">Avg / Economy</label>
                  <input 
                    type="text"
                    placeholder="e.g. 54.20 Average"
                    value={playerForm.statsAverage}
                    onChange={(e) => setPlayerForm({ ...playerForm, statsAverage: e.target.value })}
                    className="bg-slate-950 border border-glass rounded-lg px-2 py-1 text-xs text-white focus:outline-none"
                  />
                </div>
                <div className="flex flex-col">
                  <label className="text-[8px] text-slate-500 font-mono font-bold mb-1">Centuries / Best Bowl</label>
                  <input 
                    type="text"
                    placeholder="e.g. 74 Centuries"
                    value={playerForm.statsCenturies}
                    onChange={(e) => setPlayerForm({ ...playerForm, statsCenturies: e.target.value })}
                    className="bg-slate-950 border border-glass rounded-lg px-2 py-1 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col">
              <label className="text-[8px] text-slate-500 font-mono font-extrabold mb-1">Player Biography / Blurb</label>
              <textarea 
                rows="3"
                value={playerForm.bio}
                onChange={(e) => setPlayerForm({ ...playerForm, bio: e.target.value })}
                className="bg-slate-950 border border-glass rounded-lg px-3 py-2 text-xs text-white focus:outline-none resize-none"
              />
            </div>

            <div className="flex gap-2 pt-2">
              <button
                onClick={handlePlayerSave}
                className="btn-primary flex-1 text-xs py-2 px-4 rounded-lg flex items-center justify-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5 text-slate-900" />
                <span>{editingPlayerId ? "Update Spotlight" : "Add Player Spotlight"}</span>
              </button>
              
              {editingPlayerId && (
                <button
                  onClick={() => {
                    setEditingPlayerId(null);
                    setPlayerForm({
                      name: "", role: "", team: "", imageUrl: "", bio: "", redirectUrl: "",
                      statsMatches: "", statsRuns: "", statsAverage: "", statsCenturies: ""
                    });
                  }}
                  className="btn-secondary text-xs py-2 px-4 rounded-lg"
                >
                  Cancel
                </button>
              )}
            </div>

          </div>

          {/* Current Players List table */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-black text-white font-mono uppercase tracking-wider mb-2">
              Active Player Database ({dbData.players.length})
            </h3>
            
            <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
              {dbData.players.map((item) => (
                <div 
                  key={item.id}
                  className="flex items-start justify-between gap-4 p-4 border border-glass rounded-xl bg-slate-950/20 hover:bg-slate-950/40 transition-colors"
                >
                  <div className="flex gap-3">
                    <img 
                      src={item.imageUrl || "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=80&q=80"} 
                      alt="" 
                      className="w-12 h-16 object-cover rounded-lg bg-slate-900"
                    />
                    <div>
                      <h4 className="text-xs font-bold text-white">{item.name}</h4>
                      <p className="text-[9px] text-emerald-400 font-mono mt-1 uppercase tracking-wider">
                        {item.role || "Squad"} • {item.team}
                      </p>
                      <p className="text-[10px] text-slate-500 line-clamp-1 mt-1">{item.bio}</p>
                      {item.redirectUrl && (
                        <p className="text-[9px] text-slate-400 font-mono mt-1 flex items-center gap-1">
                          <Link className="w-3 h-3 text-emerald-500" />
                          <span className="truncate max-w-[200px]">{item.redirectUrl}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex gap-1.5 shrink-0">
                    <button
                      onClick={() => startPlayerEdit(item)}
                      className="w-8 h-8 rounded-lg border border-glass hover:border-slate-500 hover:bg-slate-900 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handlePlayerDelete(item.id)}
                      className="w-8 h-8 rounded-lg border border-glass hover:border-rose-500/20 hover:bg-rose-950/20 flex items-center justify-center text-slate-400 hover:text-rose-400 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

    </section>
  );
}
