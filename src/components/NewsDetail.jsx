import { useParams, Link } from "react-router-dom";
import {
  Calendar,
  ArrowLeft,
  ArrowUpRight,
  Clock,
  ChevronRight,
  TrendingUp,
  User,
} from "lucide-react";

function getReadingTime(text) {
  if (!text) return "1 min read";
  const words = text.split(/\s+/).length;
  const mins = Math.max(1, Math.ceil(words / 200));
  return `${mins} min read`;
}

/* Shared styles */
const card = {
  background: "rgba(15, 20, 30, 0.6)",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: 12,
  overflow: "hidden",
};

const greenBtn = {
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
  background: "#16a34a",
  color: "#fff",
  fontSize: 13,
  fontWeight: 700,
  padding: "10px 24px",
  borderRadius: 8,
  textTransform: "uppercase",
  letterSpacing: "0.06em",
  border: "none",
  cursor: "pointer",
  textDecoration: "none",
};

export default function NewsDetail({ newsList }) {
  const { slug } = useParams();
  const article = newsList?.find((n) => n.slug === slug);
  const relatedArticles = newsList?.filter((n) => n.slug !== slug).slice(0, 5);

  if (!article) {
    return (
      <div style={{ minHeight: "60vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "80px 20px" }}>
        <h1 style={{ fontFamily: "Outfit, sans-serif", fontSize: 28, fontWeight: 800, color: "#fff", marginBottom: 12 }}>
          Article Not Found
        </h1>
        <p style={{ fontSize: 15, color: "#94a3b8", marginBottom: 24 }}>
          The article you're looking for doesn't exist or may have been removed.
        </p>
        <Link to="/" style={greenBtn}>
          <ArrowLeft style={{ width: 16, height: 16 }} />
          Back to News
        </Link>
      </div>
    );
  }

  const hasExternalUrl = article.redirectUrl && article.redirectUrl.trim() !== "";

  return (
    <article>
      {/* ── Breadcrumb ── */}
      <nav style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: "#64748b", marginBottom: 24, flexWrap: "wrap" }}>
        <Link to="/" style={{ color: "#94a3b8", textDecoration: "none" }}
          onMouseEnter={(e) => (e.target.style.color = "#22c55e")}
          onMouseLeave={(e) => (e.target.style.color = "#94a3b8")}>
          Home
        </Link>
        <ChevronRight style={{ width: 14, height: 14 }} />
        <Link to="/" style={{ color: "#94a3b8", textDecoration: "none" }}
          onMouseEnter={(e) => (e.target.style.color = "#22c55e")}
          onMouseLeave={(e) => (e.target.style.color = "#94a3b8")}>
          Cricket News
        </Link>
        <ChevronRight style={{ width: 14, height: 14 }} />
        <span style={{ color: "#cbd5e1", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: 300 }}>
          {article.title}
        </span>
      </nav>

      {/* ── Two-Column Layout ── */}
      <div style={{ display: "flex", gap: 32, alignItems: "flex-start" }}>

        {/* ===== LEFT: Article ===== */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ ...card, padding: 0 }}>

            {/* Hero Image */}
            <div style={{ width: "100%", aspectRatio: "2/1", overflow: "hidden", background: "#0a0f18" }}>
              <img
                src={article.imageUrl}
                alt={article.title}
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1531415080290-bc98545bab3f?w=1200&q=80"; }}
              />
            </div>

            {/* Article Content */}
            <div style={{ padding: "32px 40px 40px" }}>

              {/* Category */}
              <div style={{ fontSize: 12, fontWeight: 700, color: "#22c55e", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 14, textAlign: "center" }}>
                {article.category || "Cricket News"}
              </div>

              {/* Title */}
              <h1 style={{
                fontFamily: "Outfit, sans-serif",
                fontSize: "2rem",
                fontWeight: 900,
                color: "#fff",
                lineHeight: 1.25,
                margin: "0 0 16px 0",
                textAlign: "center",
              }}>
                {article.title}
              </h1>

              {/* Meta: Date + Author + Reading Time */}
              <div style={{
                display: "flex",
                justifyContent: "center",
                flexWrap: "wrap",
                gap: 16,
                fontSize: 13,
                color: "#64748b",
                marginBottom: 28,
                textAlign: "center",
              }}>
                <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
                  <Calendar style={{ width: 14, height: 14, color: "#22c55e" }} />
                  {article.date || "Today"}
                </span>
                <span>•</span>
                <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
                  <User style={{ width: 14, height: 14, color: "#22c55e" }} />
                  BY CRICINFO DESK
                </span>
                <span>•</span>
                <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
                  <Clock style={{ width: 14, height: 14, color: "#22c55e" }} />
                  {getReadingTime(article.description)}
                </span>
              </div>

              {/* Separator */}
              <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", marginBottom: 28 }} />

              {/* Article Body */}
              <div style={{ maxWidth: 680, margin: "0 auto" }}>
                <p style={{ fontSize: 16, color: "#cbd5e1", lineHeight: 1.85, margin: 0, whiteSpace: "pre-line" }}>
                  {article.description}
                </p>
              </div>

              {/* Action Buttons */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center", marginTop: 36, paddingTop: 28, borderTop: "1px solid rgba(255,255,255,0.08)" }}>
                <Link to="/" style={greenBtn}>
                  <ArrowLeft style={{ width: 14, height: 14 }} />
                  Back to News
                </Link>
                {hasExternalUrl && (
                  <a href={article.redirectUrl} target="_blank" rel="noreferrer" style={greenBtn}>
                    Visit Source
                    <ArrowUpRight style={{ width: 14, height: 14 }} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* ===== RIGHT: Sidebar ===== */}
        <div style={{ width: 300, flexShrink: 0 }}>
          <div style={{ position: "sticky", top: 32 }}>

            {/* LATEST NEWS sidebar */}
            <h3 style={{
              fontFamily: "Outfit, sans-serif",
              fontSize: 18,
              fontWeight: 800,
              color: "#fff",
              margin: "0 0 20px 0",
              letterSpacing: "-0.01em",
            }}>
              LATEST NEWS
            </h3>

            <div>
              {(relatedArticles || []).map((item, idx) => (
                <Link
                  key={item.id}
                  to={`/news/${item.slug}`}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 14,
                    padding: "14px 0",
                    borderBottom: idx < (relatedArticles?.length || 0) - 1 ? "1px solid rgba(255,255,255,0.06)" : "none",
                    textDecoration: "none",
                    color: "inherit",
                  }}
                >
                  {/* Green circle number */}
                  <span style={{
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    background: "#16a34a",
                    color: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 14,
                    fontWeight: 800,
                    flexShrink: 0,
                    fontFamily: "Outfit, sans-serif",
                  }}>
                    {idx + 1}
                  </span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{
                      fontSize: 14,
                      fontWeight: 600,
                      color: "#e2e8f0",
                      lineHeight: 1.4,
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                    }}>
                      {item.title}
                    </div>
                    <div style={{ fontSize: 12, color: "#64748b", marginTop: 4 }}>
                      {item.date || "Today"}
                    </div>
                  </div>
                </Link>
              ))}
            </div>

          </div>
        </div>

      </div>
    </article>
  );
}
