"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

import { LINKEDIN } from "@/data/home";
import { getGsap } from "@/lib/gsap";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx: { revert: () => void } | null = null;

    async function init() {
      const { gsap } = await getGsap();

      ctx = gsap.context(() => {
        // Gentle entrance on load only — no scroll-linked shear, stack, or fade-out
        // so the headline, portrait, and positioning statement never disappear on scroll.
        const tl = gsap.timeline({ delay: 0 });
        tl.from(".yk-n1",    { y: 28, opacity: 0, duration: 0.7, ease: "power3.out", clearProps: "transform,opacity" });
        tl.from(".yk-n2",    { y: 28, opacity: 0, duration: 0.7, ease: "power3.out", clearProps: "transform,opacity" }, "-=0.5");
        tl.from(".yk-sub",   { y: 14, opacity: 0, duration: 0.55, stagger: 0.08, ease: "power2.out", clearProps: "transform,opacity" }, "-=0.4");
        tl.from(".yk-cta",   { y: 12, opacity: 0, duration: 0.5, ease: "power2.out", clearProps: "transform,opacity" }, "-=0.3");
        tl.from(".yk-photo", { opacity: 0, duration: 0.75, ease: "power2.out", clearProps: "opacity" }, "-=0.6");
      }, ref);
    }

    init();

    return () => { ctx?.revert(); };
  }, []);

  return (
    <section
      id="top"
      ref={ref}
      className="relative w-full overflow-hidden"
      style={{ background: "#ffffff" }}
    >
      {/* Watermark — editorial presence */}
      <div
        aria-hidden="true"
        className="yk-watermark absolute pointer-events-none select-none"
        style={{
          fontFamily: "var(--font-cormorant)",
          fontSize: "clamp(200px, 38vw, 520px)",
          fontWeight: 700,
          color: "#0A0A0A",
          opacity: 0.03,
          lineHeight: 1,
          left: "-0.05em",
          bottom: "-0.12em",
          zIndex: 0,
        }}
      >
        YK
      </div>

      {/* Grounded two-column layout: text left, portrait right on desktop; stacked on mobile.
          Scrolls naturally with the page — no fixed overlay or horizontal shear. */}
      <div
        className="yk-hero-grid relative z-10 w-full"
        style={{ minHeight: "calc(100vh - 60px)", marginTop: "60px" }}
      >
        {/* Text column */}
        <div className="yk-names px-6 md:px-16 py-12 lg:py-20 flex flex-col justify-center" style={{ minWidth: 0 }}>
          <h1 style={{ margin: 0 }}>
            <span
              className="yk-n1 block"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "var(--text-hero)",
                fontWeight: 600,
                color: "#0A0A0A",
                lineHeight: 0.88,
                letterSpacing: "-0.03em",
              }}
            >
              YESIDE
            </span>
            <span
              className="yk-n2 block"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "var(--text-hero)",
                fontWeight: 600,
                color: "#0A0A0A",
                lineHeight: 0.88,
                letterSpacing: "-0.03em",
                marginBottom: "28px",
              }}
            >
              KAZEEM
            </span>
          </h1>

          {/* Credentials */}
          <div
            className="yk-sub"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "var(--text-meta)",
              color: "rgba(10,10,10,0.68)",
              letterSpacing: "var(--tracking-label)",
              marginBottom: "28px",
            }}
          >
            FIA &middot; FNAS &middot; BOARD DIRECTOR &middot; CO-FOUNDER
          </div>

          {/* Tagline — stays steadily visible as user reads and scrolls */}
          <p
            className="yk-sub"
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "var(--text-statement)",
              fontStyle: "italic",
              fontWeight: 400,
              color: "rgba(10,10,10,0.88)",
              maxWidth: "540px",
              lineHeight: "var(--leading-snug)",
              marginBottom: "36px",
            }}
          >
            I build what Africa&apos;s financial future needs.
          </p>

          {/* Primary & secondary CTAs */}
          <div className="yk-cta flex flex-wrap items-center gap-4">
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              className="yk-btn-primary"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "var(--text-label)",
                color: "#ffffff",
                letterSpacing: "var(--tracking-label)",
                textDecoration: "none",
                background: "#1B3A6B",
                padding: "15px 30px",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              INVITE TO SPEAK <span aria-hidden="true">→</span>
            </a>

            <Link
              href="/journey"
              className="yk-btn-secondary"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "var(--text-label)",
                color: "#0A0A0A",
                letterSpacing: "var(--tracking-label)",
                textDecoration: "none",
                border: "1px solid rgba(10,10,10,0.22)",
                padding: "14px 26px",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              CAREER JOURNEY <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        {/* Portrait column — naturally anchored inside Hero, no fixed overlay */}
        <div className="yk-photo relative">
          <Image
            src="/images/yeside-hero.jpg"
            alt="Yeside Kazeem FIA FNAS"
            width={500}
            height={667}
            preload
            sizes="(max-width: 1023px) 100vw, 38vw"
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top", display: "block" }}
          />
        </div>
      </div>
    </section>
  );
}
