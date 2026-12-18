"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { contactColumns, LINKEDIN } from "@/data/home";
import { getGsap } from "@/lib/gsap";

export function Contact() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx: { revert: () => void } | null = null;

    async function init() {
      const { gsap } = await getGsap();

      ctx = gsap.context(() => {
        gsap.from(".ct-reveal", {
          opacity: 0,
          y: 24,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 82%",
            once: true,
          },
        });
      }, ref);
    }

    init();

    return () => { ctx?.revert(); };
  }, []);

  return (
    <footer
      id="contact"
      ref={ref}
      className="w-full px-6 md:px-16"
      style={{
        background: "#0C0907",
        paddingTop: "clamp(72px, 10vh, 112px)",
        paddingBottom: "clamp(56px, 8vh, 88px)",
      }}
    >
      <div className="flex flex-col justify-between" style={{ gap: "clamp(48px, 7vh, 72px)" }}>
        {/* Header & statement */}
        <div className="ct-reveal">
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "var(--text-label)",
              color: "#B5892B",
              letterSpacing: "var(--tracking-wide)",
              marginBottom: "20px",
            }}
          >
            GET IN TOUCH
          </div>
          <div
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(64px, 11vw, 152px)",
              fontWeight: 600,
              color: "#ffffff",
              lineHeight: 0.88,
              letterSpacing: "-0.03em",
              marginBottom: "32px",
            }}
          >
            YESIDE<br />KAZEEM
          </div>

          <p
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "var(--text-statement)",
              fontStyle: "italic",
              fontWeight: 400,
              color: "rgba(255,255,255,0.74)",
              maxWidth: "560px",
              lineHeight: "var(--leading-snug)",
            }}
          >
            Building what matters, wherever it needs to be built.
          </p>
        </div>

        {/* Three alphabetical engagement columns */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-10 py-10"
          style={{
            borderTop: "1px solid rgba(255,255,255,0.10)",
            borderBottom: "1px solid rgba(255,255,255,0.10)",
          }}
        >
          {contactColumns.map((col) => (
            <div key={col.label} className="ct-reveal">
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "var(--text-label)",
                  color: "rgba(255,255,255,0.34)",
                  letterSpacing: "var(--tracking-label)",
                  marginBottom: "10px",
                }}
              >
                {col.n}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "var(--text-label)",
                  color: "#B5892B",
                  letterSpacing: "var(--tracking-wide)",
                  marginBottom: "18px",
                }}
              >
                {col.label}
              </div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {col.lines.map((line) => (
                  <li
                    key={line}
                    style={{
                      fontFamily: "var(--font-dm)",
                      fontSize: "var(--text-body)",
                      color: "rgba(255,255,255,0.76)",
                      lineHeight: 1.9,
                    }}
                  >
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom CTA bar */}
        <div className="ct-reveal flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              className="yk-btn-brass"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "var(--text-label)",
                color: "#0C0907",
                fontWeight: 500,
                letterSpacing: "var(--tracking-label)",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                background: "#B5892B",
                padding: "15px 32px",
                whiteSpace: "nowrap",
              }}
            >
              CONNECT ON LINKEDIN <span aria-hidden="true">→</span>
            </a>

            <Link
              href="/journey"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "var(--text-label)",
                color: "rgba(255,255,255,0.82)",
                letterSpacing: "var(--tracking-label)",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                border: "1px solid rgba(255,255,255,0.20)",
                padding: "14px 26px",
                whiteSpace: "nowrap",
              }}
            >
              EXPLORE JOURNEY <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "var(--text-label)",
              color: "rgba(255,255,255,0.68)",
              letterSpacing: "0.12em",
              lineHeight: "var(--leading-loose)",
            }}
          >
            LONDON &middot; LAGOS
          </div>
        </div>
      </div>
    </footer>
  );
}
