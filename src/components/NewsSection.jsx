import { Link } from "react-router-dom";
import { Calendar, ArrowRight, Search } from "lucide-react";

export default function NewsSection({ newsList }) {
  if (!newsList || newsList.length === 0) return null;

  const firstNews = newsList[0];
  const restNews = newsList.slice(1);

  const getLink = (article) => {
    if (article.slug) return `/news/${article.slug}`;
    if (article.redirectUrl && article.redirectUrl.trim()) return article.redirectUrl;
    return null;
  };
  const isExternal = (article) =>
    !article.slug && article.redirectUrl && article.redirectUrl.trim();

  const Wrap = ({ article, children, style }) => {
    const href = getLink(article);
    if (!href) return <div style={style}>{children}</div>;
    if (isExternal(article))
      return <a href={href} target="_blank" rel="noreferrer" style={{ ...style, textDecoration: "none", color: "inherit" }}>{children}</a>;
    return <Link to={href} style={{ ...style, textDecoration: "none", color: "inherit" }}>{children}</Link>;
  };

  /* ── Shared Styles ── */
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
  const metaText = { fontSize: 13, color: "#94a3b8" };

  return (
    <section>

      {/* ══════════════════════════════════════════
          ROW 1:  FEATURED ARTICLE (Full Width)
         ══════════════════════════════════════════ */}
      <Wrap article={firstNews} style={{ display: "block", marginBottom: 40 }}>
        <div style={{ ...card, padding: 0 }}>
          {/* Large Hero Image */}
          <div style={{ width: "100%", aspectRatio: "2.2/1", overflow: "hidden", background: "#0a0f18" }}>
            <img
              src={firstNews.imageUrl}
              alt={firstNews.title}
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1531415080290-bc98545bab3f?w=1200&q=80"; }}
            />
          </div>

          {/* Centered Text Content */}
          <div style={{ padding: "28px 40px 36px", textAlign: "center" }}>
            {/* Category label */}
            <div style={{ fontSize: 12, fontWeight: 700, color: "#22c55e", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 12 }}>
              {firstNews.category || "Featured"}
            </div>

            {/* Title */}
            <h2 style={{
              fontFamily: "Outfit, sans-serif",
              fontSize: "1.75rem",
              fontWeight: 800,
              color: "#fff",
              lineHeight: 1.3,
              margin: "0 auto 14px",
              maxWidth: 700,
            }}>
              {firstNews.title}
            </h2>

            {/* Date + Author */}
            <div style={{ ...metaText, marginBottom: 16 }}>
              {firstNews.date || "Today"} • BY CRICINFO DESK
            </div>

            {/* Excerpt */}
            <p style={{
              fontSize: 15,
              color: "#94a3b8",
              lineHeight: 1.7,
              margin: "0 auto 24px",
              maxWidth: 650,
            }}>
              {firstNews.description?.length > 200
                ? firstNews.description.substring(0, 200) + "..."
                : firstNews.description}
            </p>

            {/* READ MORE Button */}
            {getLink(firstNews) && (
              <span style={greenBtn}>READ MORE</span>
            )}
          </div>
        </div>
      </Wrap>

      {/* ══════════════════════════════════════════
          ROW 2+: ARTICLES (Left) + SIDEBAR (Right)
         ══════════════════════════════════════════ */}
      <div style={{ display: "flex", gap: 32, alignItems: "flex-start" }}>

        {/* ── Left Column: Article Cards ── */}
        <div style={{ flex: 1, minWidth: 0 }}>
          {restNews.map((article, idx) => (
            <Wrap key={article.id} article={article} style={{ display: "block", marginBottom: 28 }}>
              <div style={{ ...card, display: "flex", flexDirection: "row" }}>
                {/* Image Left */}
                <div style={{
                  width: 280,
                  minHeight: 200,
                  flexShrink: 0,
                  overflow: "hidden",
                  background: "#0a0f18",
                }}>
                  <img
                    src={article.imageUrl}
                    alt={article.title}
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                    onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1540747737956-37872404a82f?w=600&q=80"; }}
                  />
                </div>

                {/* Text Right */}
                <div style={{ padding: "24px 28px", flex: 1, minWidth: 0, display: "flex", flexDirection: "column", justifyContent: "center" }}>
                  {/* Title */}
                  <h3 style={{
                    fontFamily: "Outfit, sans-serif",
                    fontSize: "1.25rem",
                    fontWeight: 800,
                    color: "#fff",
                    lineHeight: 1.3,
                    margin: "0 0 10px 0",
                  }}>
                    {article.title}
                  </h3>

                  {/* Date + Author */}
                  <div style={{ ...metaText, fontSize: 12, marginBottom: 12 }}>
                    {article.date || "Today"} • BY CRICINFO DESK
                  </div>

                  {/* Excerpt */}
                  <p style={{
                    fontSize: 14,
                    color: "#94a3b8",
                    lineHeight: 1.65,
                    margin: "0 0 16px 0",
                    display: "-webkit-box",
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}>
                    {article.description}
                  </p>

                  {/* READ MORE Button */}
                  {getLink(article) && (
                    <span style={{ ...greenBtn, fontSize: 12, padding: "8px 20px" }}>
                      READ MORE
                    </span>
                  )}
                </div>
              </div>
            </Wrap>
          ))}
        </div>

        {/* ── Right Column: Sidebar ── */}
        <div style={{ width: 300, flexShrink: 0 }}>
          <div style={{ position: "sticky", top: 32 }}>

            {/* LATEST NEWS */}
            <div style={{ marginBottom: 28 }}>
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
                {newsList.map((article, idx) => {
                  const href = getLink(article);
                  const inner = (
                    <div style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 14,
                      padding: "12px 0",
                      borderBottom: idx < newsList.length - 1 ? "1px solid rgba(255,255,255,0.06)" : "none",
                    }}>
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
                          {article.title}
                        </div>
                        <div style={{ fontSize: 12, color: "#64748b", marginTop: 4 }}>
                          {article.date || "Today"}
                        </div>
                      </div>
                    </div>
                  );

                  if (!href) return <div key={article.id}>{inner}</div>;
                  if (isExternal(article))
                    return <a key={article.id} href={href} target="_blank" rel="noreferrer" style={{ textDecoration: "none", color: "inherit", display: "block" }}>{inner}</a>;
                  return <Link key={article.id} to={href} style={{ textDecoration: "none", color: "inherit", display: "block" }}>{inner}</Link>;
                })}
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
