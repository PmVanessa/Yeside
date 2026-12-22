const stats = [
  { n: "20+", label: "YEARS",   context: "Two continents. One direction." },
  { n: "12+", label: "ROLES",   context: "From analyst to board director." },
  { n: "8",   label: "MARKETS", context: "Entered on purpose." },
];

export function StatsMarquee() {
  return (
    <section
      className="py-12 md:py-20"
      style={{
        background: "#0F1F3D",
      }}
    >
      <div
        className="px-6 md:px-16 grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-12"
      >
        {stats.map((s, i) => (
          <div key={i} className="sm-stat">
            {/* Number */}
            <div style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(56px, 7vw, 112px)",
              fontWeight: 600,
              color: "#B5892B",
              lineHeight: 0.88,
              marginBottom: "14px",
            }}>
              {s.n}
            </div>

            {/* Label */}
            <div style={{
              fontFamily: "var(--font-mono)",
              fontSize: "var(--text-label)",
              color: "rgba(255,255,255,0.88)",
              letterSpacing: "var(--tracking-wide)",
              marginBottom: "8px",
            }}>
              {s.label}
            </div>

            {/* Context */}
            <div style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(17px, 1.6vw, 22px)",
              fontStyle: "italic",
              color: "rgba(255,255,255,0.68)",
              lineHeight: "var(--leading-snug)",
            }}>
              {s.context}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
