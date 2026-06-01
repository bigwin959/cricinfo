import { UserCheck, Star, ArrowUpRight } from "lucide-react";

export default function PlayerSpotlight({ playersList }) {
  return (
    <section className="mb-16">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <UserCheck className="w-5 h-5 text-emerald-400" />
          <h2 className="text-xl md:text-2xl font-extrabold text-white tracking-tight font-display">
            WORLD-CLASS PLAYER SPOTLIGHTS
          </h2>
        </div>
        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider font-mono bg-slate-900 border border-glass px-2.5 py-1 rounded">
          Roster Telemetry
        </span>
      </div>

      {/* Roster Cards Grid */}
      <div className="grid-container">
        {playersList.map((player) => {
          const isLink = player.redirectUrl && player.redirectUrl.trim() !== "";

          const CardBody = (
            <>
              {/* Photo Area with hover zooms */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-slate-900 via-slate-950 to-emerald-950/30 flex items-center justify-center border-b border-glass">
                {/* Fallback Icon centered behind the image */}
                <UserCheck className="absolute w-12 h-12 text-emerald-500/15 pointer-events-none" />

                <img
                  src={player.imageUrl || "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=800&q=80"}
                  alt={player.name}
                  className="absolute inset-0 w-full h-full object-cover object-top"
                  loading="lazy"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />

                {/* Team Tag */}
                <span className="absolute bottom-3 left-3 text-[9px] bg-slate-950/80 text-white border border-glass px-2 py-0.5 rounded font-black font-mono uppercase tracking-wider">
                  {player.team || "International"}
                </span>

                {/* Star icon badge overlay */}
                <span className="absolute top-3 right-3 text-[10px] bg-amber-500/10 text-amber-400 border border-amber-500/20 p-1.5 rounded-full flex items-center justify-center">
                  <Star className="w-3.5 h-3.5 fill-current" />
                </span>

                {/* Redirect Link indicator on hover */}
                {isLink && (
                  <div className="absolute inset-0 bg-slate-950/60 opacity-0 hover:opacity-100 flex items-center justify-center transition-opacity duration-300 pointer-events-none">
                    <span className="flex items-center gap-1 bg-emerald-500 text-slate-950 text-xs font-black px-3.5 py-2 rounded-xl font-display shadow-lg transform translate-y-2 hover:translate-y-0 transition-transform">
                      View Profile
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                )}
              </div>

              {/* Stats & Description padding */}
              <div className="p-5 flex flex-col justify-between flex-1">
                <div>
                  <span className="text-[10px] text-emerald-400 font-mono uppercase tracking-wider font-extrabold">
                    {player.role || "Squad Roster"}
                  </span>
                  <h3 className="text-lg font-bold text-white tracking-tight font-display mb-3 group-hover:text-emerald-400 transition-colors">
                    {player.name}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed font-normal mb-5 line-clamp-3">
                    {player.bio}
                  </p>
                </div>

                {/* Telemetry Stats Grid */}
                <div className="pt-4 border-t border-glass">
                  <div className="grid grid-cols-2 gap-3 text-left">
                    {player.stats && Object.entries(player.stats).map(([label, val]) => (
                      <div key={label} className="flex flex-col bg-slate-950/40 border border-glass/40 rounded-lg p-2 font-mono">
                        <span className="text-[8px] text-slate-500 font-extrabold uppercase tracking-widest">{label}</span>
                        <span className="text-xs text-slate-200 font-bold tracking-tight mt-0.5 truncate">{val}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          );

          if (isLink) {
            return (
              <a
                key={player.id}
                href={player.redirectUrl}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col glass-card-interactive h-full no-underline"
                style={{ contentVisibility: "auto" }}
              >
                {CardBody}
              </a>
            );
          } else {
            return (
              <div
                key={player.id}
                className="group flex flex-col glass-panel overflow-hidden h-full cursor-default"
                style={{ contentVisibility: "auto" }}
              >
                {CardBody}
              </div>
            );
          }
        })}
      </div>
    </section>
  );
}
