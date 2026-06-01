import { Tv, MapPin, Award, ExternalLink } from "lucide-react";

export default function LiveMatch({ match, settings }) {
  // If ctaUrl is empty, we don't display it (as requested: default is none / hidden until edited)
  const showHeroCta = settings.heroCtaUrl && settings.heroCtaUrl.trim() !== "";
  const showMatchCta = match.ctaUrl && match.ctaUrl.trim() !== "";

  return (
    <section className="relative overflow-hidden rounded-2xl glass-panel p-6 md:p-8 mb-8">
      {/* Background Neon Grid Glow */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl -z-10 pointer-events-none" />

      {/* Scoreboard Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-glass">
        <div className="flex flex-wrap items-center gap-3">
          <div className="badge-live">Live Match</div>
          <span className="text-xs font-bold text-slate-400 font-mono tracking-widest flex items-center gap-1.5">
            <Award className="w-4 h-4 text-amber-400" />
            BORDER-GAVASKAR TROPHY
          </span>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-400 font-mono font-medium tracking-wide">
          <MapPin className="w-4 h-4 text-emerald-400" />
          <span>{match.venue || "Melbourne Cricket Ground (MCG)"}</span>
        </div>
      </div>

      {/* Main Scoreboard Telemetry Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16 py-10 lg:py-12 items-center">
        
        {/* Team 1 Score Card */}
        <div className="lg:col-span-2 flex flex-col justify-center">
          <div className="flex items-center gap-4 mb-3">
            <div 
              className="w-3 h-8 rounded-full shadow-[0_0_10px_var(--accent-green-glow)]" 
              style={{ backgroundColor: match.team1Color || "var(--accent-green)" }}
            />
            <h3 className="text-xl md:text-2xl font-black text-white tracking-tight font-display">
              {match.team1 || "India"}
            </h3>
            <span className="text-[10px] bg-slate-800/80 text-slate-300 px-2 py-0.5 rounded font-mono font-bold uppercase tracking-wider">
              {match.team1Short || "IND"}
            </span>
          </div>
          <div className="text-4xl md:text-5xl font-black text-white tracking-tight font-display gradient-text-green mt-2.5">
            {match.team1Score || "0/0"}
          </div>
        </div>

        {/* VS / Middle Status Divider */}
        <div className="flex flex-col items-center justify-center text-center py-6 lg:py-2 border-y lg:border-y-0 lg:border-x border-glass px-8 lg:px-12">
          <span className="text-sm font-black text-slate-400 tracking-widest font-mono">VS</span>
          <div className="text-[10px] font-extrabold text-emerald-400 font-mono tracking-widest uppercase bg-emerald-500/10 border border-emerald-500/20 px-4 py-1.5 rounded-full mt-3.5 animate-pulse shrink-0 whitespace-nowrap">
            {match.status || "LIVE"}
          </div>
        </div>

        {/* Team 2 Score Card */}
        <div className="lg:col-span-2 flex flex-col justify-center">
          <div className="flex items-center gap-4 mb-3">
            <div 
              className="w-3 h-8 rounded-full shadow-[0_0_10px_var(--accent-gold-glow)]" 
              style={{ backgroundColor: match.team2Color || "var(--accent-gold)" }}
            />
            <h3 className="text-xl md:text-2xl font-black text-white tracking-tight font-display">
              {match.team2 || "Australia"}
            </h3>
            <span className="text-[10px] bg-slate-800/80 text-slate-300 px-2 py-0.5 rounded font-mono font-bold uppercase tracking-wider">
              {match.team2Short || "AUS"}
            </span>
          </div>
          <div className="text-4xl md:text-5xl font-black text-white tracking-tight font-display gradient-text-gold mt-2.5">
            {match.team2Score || "Yet to Bat"}
          </div>
        </div>

      </div>

      {/* Scoreboard Footer - Custom Description & CTA Links */}
      <div className="pt-8 border-t border-glass flex flex-col md:flex-row md:items-center justify-between gap-8">
        
        {/* Match Description Slot */}
        <div className="flex-1">
          <p className="text-sm text-slate-300 leading-relaxed font-normal">
            {match.description || "No match description available."}
          </p>
        </div>

        {/* Dynamic CTA Button Block */}
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {/* ICC standings CTA - only active if custom link provided */}
          {showHeroCta && (
            <a 
              href={settings.heroCtaUrl} 
              target="_blank" 
              rel="noreferrer" 
              className="btn-secondary flex items-center gap-2 text-xs py-3 px-5 rounded-xl font-display font-bold shadow-sm"
            >
              <span>{settings.heroCtaText || "ICC Standings"}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}

          {/* Match Specific Live Broadcast CTA */}
          {showMatchCta && (
            <a 
              href={match.ctaUrl} 
              target="_blank" 
              rel="noreferrer" 
              className="btn-primary flex items-center gap-2 text-xs py-3 px-5 rounded-xl font-display font-bold"
            >
              <Tv className="w-3.5 h-3.5 text-slate-900" />
              <span>{match.ctaText || "Watch Live Broadcast"}</span>
            </a>
          )}
        </div>

      </div>
    </section>
  );
}
