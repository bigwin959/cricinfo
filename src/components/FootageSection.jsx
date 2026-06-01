import { useState } from "react";
import { Play, Film, Clock, X, Info } from "lucide-react";

export default function FootageSection({ footageList }) {
  const [activeVideo, setActiveVideo] = useState(null);

  const handleCardClick = (clip, e) => {
    // If redirectUrl is specified, let standard anchor tags handle navigation
    if (clip.redirectUrl && clip.redirectUrl.trim() !== "") {
      return;
    }
    
    // Otherwise, block default and show our gorgeous overlay modal!
    e.preventDefault();
    setActiveVideo(clip);
  };

  return (
    <section className="mb-12">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Film className="w-5 h-5 text-emerald-400" />
          <h2 className="text-xl md:text-2xl font-extrabold text-white tracking-tight font-display">
            RECENT FOOTAGE & REPLAYS
          </h2>
        </div>
        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider font-mono bg-slate-900 border border-glass px-2.5 py-1 rounded">
          High Frame-Rate Coverage
        </span>
      </div>

      {/* Highlights Grid */}
      <div className="grid-container">
        {footageList.map((clip) => {
          const isLink = clip.redirectUrl && clip.redirectUrl.trim() !== "";

          const CardBody = (
            <>
              {/* Thumbnail Container */}
              <div className="relative aspect-video w-full overflow-hidden bg-gradient-to-br from-slate-900 via-slate-950 to-emerald-950/30 flex items-center justify-center border-b border-glass">
                {/* Fallback Icon centered behind the image */}
                <Film className="absolute w-10 h-10 text-emerald-500/15 pointer-events-none" />

                <img
                  src={clip.imageUrl || "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=800&q=80"}
                  alt={clip.title}
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="lazy"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />

                {/* Glassmorphic Play button overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-slate-950/40 hover:bg-slate-950/60 transition-colors duration-300">
                  <div className="w-14 h-14 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center shadow-[0_0_20px_var(--accent-green-glow)] transform scale-100 group-hover:scale-110 transition-transform duration-300">
                    <Play className="w-6 h-6 fill-current ml-1" />
                  </div>
                </div>

                {/* Duration Tag */}
                <span className="absolute bottom-3 right-3 text-[10px] bg-slate-950/80 text-white border border-glass px-2 py-0.5 rounded font-bold font-mono flex items-center gap-1">
                  <Clock className="w-3 h-3 text-emerald-400" />
                  {clip.duration || "00:00"}
                </span>

                {/* Category badge */}
                <span className="absolute top-3 left-3 text-[10px] bg-slate-950/80 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded font-extrabold uppercase tracking-wider font-mono">
                  {clip.category || "Footage"}
                </span>
              </div>

              {/* Descriptions & Text */}
              <div className="p-5 flex flex-col justify-between flex-1">
                <div>
                  <h3 className="text-lg font-bold text-white tracking-tight leading-snug font-display mb-2 group-hover:text-emerald-400 transition-colors">
                    {clip.title}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">
                    {clip.description}
                  </p>
                </div>

                {/* Interactive State Bar */}
                <div className="mt-4 pt-3 border-t border-glass flex items-center justify-between text-[10px] text-slate-400 font-mono uppercase tracking-wider">
                  <span>Replay Mode</span>
                  {isLink ? (
                    <span className="text-emerald-400 font-bold flex items-center gap-0.5">
                      Redirect Active
                    </span>
                  ) : (
                    <span className="text-slate-500 flex items-center gap-0.5">
                      <Info className="w-3 h-3" /> Inline Player
                    </span>
                  )}
                </div>
              </div>
            </>
          );

          if (isLink) {
            return (
              <a
                key={clip.id}
                href={clip.redirectUrl}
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
                key={clip.id}
                onClick={(e) => handleCardClick(clip, e)}
                className="group flex flex-col glass-card-interactive h-full"
                style={{ contentVisibility: "auto" }}
              >
                {CardBody}
              </div>
            );
          }
        })}
      </div>

      {/* Simulated Premium Video Player Modal */}
      {activeVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(5, 10, 15, 0.85)" }}>
          <div className="relative w-full max-w-4xl glass-panel overflow-hidden border border-emerald-500/20 shadow-[0_0_50px_rgba(16,185,129,0.15)] rounded-2xl">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-glass" style={{ background: "rgba(10, 20, 30, 0.6)" }}>
              <div className="flex flex-col">
                <span className="text-[10px] text-emerald-400 font-mono uppercase tracking-widest font-extrabold">Now Broadcasting Replay</span>
                <h4 className="text-md md:text-lg font-bold text-white tracking-tight font-display">{activeVideo.title}</h4>
              </div>
              <button 
                onClick={() => setActiveVideo(null)}
                className="w-8 h-8 rounded-full border border-glass hover:border-slate-500 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Video Canvas Placeholder */}
            <div className="relative aspect-video w-full bg-black flex flex-col items-center justify-center text-center p-6 border-b border-glass">
              {/* Overlay elements */}
              <div className="absolute inset-0 bg-cover opacity-20 pointer-events-none" style={{ backgroundImage: `url(${activeVideo.imageUrl})` }} />
              
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-20 h-20 rounded-full border-2 border-dashed border-emerald-400 flex items-center justify-center mb-4 animate-spin" style={{ animationDuration: "12s" }}>
                  <Film className="w-8 h-8 text-emerald-400" />
                </div>
                <h5 className="text-xl font-extrabold text-white font-display mb-2">Broadcasting Match Replay Stream</h5>
                <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
                  Initializing secure connection to regional broadcasters. High frame-rate feed telemetry is compiling score-card sync blocks.
                </p>
                
                {/* Score overlay */}
                <div className="flex items-center gap-1.5 bg-slate-900/90 border border-emerald-500/20 px-4 py-2 rounded-xl mt-6 font-mono text-[10px] tracking-wider text-emerald-400 font-bold uppercase shadow-lg">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Audio Stream Synchronized
                </div>
              </div>
            </div>

            {/* Video description footer */}
            <div className="p-6" style={{ background: "rgba(10, 20, 30, 0.4)" }}>
              <p className="text-xs text-slate-300 leading-relaxed">
                {activeVideo.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
