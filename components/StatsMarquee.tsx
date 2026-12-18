"use client";

import { useEffect, useRef } from "react";
import { getGsap } from "@/lib/gsap";

const stats = [
  { n: "20+", label: "YEARS",   context: "Two continents. One direction." },
  { n: "12+", label: "ROLES",   context: "From analyst to board director." },
  { n: "8",   label: "MARKETS", context: "Entered on purpose." },
];

export function StatsMarquee() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    let ctx: { revert: () => void } | null = null;

    async function init() {
      const { gsap } = await getGsap();

      ctx = gsap.context(() => {
        gsap.from(".sm-stat", {
          opacity: 0,
          y: 24,
          duration: 0.75,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 86%",
            once: true,
          },
        });
      }, ref);
    }

    init();

    return () => { ctx?.revert(); };
  }, []);

  return (
    <section
      ref={ref}
      style={{
        background: "#0F1F3D",
        padding: "clamp(56px, 9vh, 104px) 0",
      }}
    >
      <div
        className="px-6 md:px-16 grid grid-cols-1 sm:grid-cols-3"
        style={{ gap: "clamp(28px, 4vw, 56px)" }}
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
