import Image from "next/image";
import Link from "next/link";

import { LINKEDIN } from "@/data/home";

export function Hero() {
  return (
    <section
      id="top"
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
        className="yk-hero-grid relative z-10 w-full lg:min-h-[calc(100vh-60px)]"
        style={{ marginTop: "60px" }}
      >
        {/* Text column */}
        <div className="yk-names px-6 md:px-16 py-9 md:py-12 lg:py-20 flex flex-col justify-center" style={{ minWidth: 0 }}>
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
