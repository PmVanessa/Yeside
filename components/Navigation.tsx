"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LINKEDIN } from "@/data/home";

type NavKey = "home" | "record" | "journey" | "contact";

const links: { key: NavKey; label: string; href: string }[] = [
  { key: "home",    label: "HOME",          href: "/" },
  { key: "record",  label: "ON THE RECORD", href: "/#on-the-record" },
  { key: "journey", label: "JOURNEY",       href: "/journey" },
  { key: "contact", label: "CONTACT",       href: "/#contact" },
];

export function Navigation() {
  const pathname = usePathname();
  const isLight = pathname === "/";
  const [open, setOpen] = useState(false);
  const [homeSection, setHomeSection] = useState<"home" | "record" | "contact">("home");

  // Accurate scroll-spy on Home so HOME / ON THE RECORD / CONTACT highlight intuitively
  useEffect(() => {
    if (pathname !== "/") return;

    const updateActive = () => {
      const contactEl = document.getElementById("contact");
      const recordEl = document.getElementById("on-the-record");

      if (contactEl && contactEl.getBoundingClientRect().top <= 240) {
        setHomeSection("contact");
      } else if (recordEl && recordEl.getBoundingClientRect().top <= 200) {
        setHomeSection("record");
      } else {
        setHomeSection("home");
      }
    };

    const rafId = requestAnimationFrame(updateActive);
    window.addEventListener("scroll", updateActive, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", updateActive);
    };
  }, [pathname]);

  const activeKey: NavKey = pathname?.startsWith("/journey") ? "journey" : homeSection;

  const bg = isLight ? "rgba(255,255,255,0.96)" : "rgba(8,8,8,0.94)";
  const border = isLight ? "rgba(10,10,10,0.08)" : "rgba(255,255,255,0.08)";
  const logoColor = isLight ? "#0A0A0A" : "#ffffff";
  const activeColor = isLight ? "#1B3A6B" : "#ffffff";
  const inactiveColor = isLight ? "rgba(10,10,10,0.62)" : "rgba(255,255,255,0.68)";
  const iconColor = isLight ? "#0A0A0A" : "#ffffff";

  function handleNavClick(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    setOpen(false);
    if (pathname === "/" && href === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (pathname === "/" && href.startsWith("/#")) {
      const id = href.slice(2);
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  }

  return (
    <>
      <nav
        aria-label="Primary"
        className="fixed top-0 left-0 right-0 z-50 px-6 md:px-16"
        style={{
          background: bg,
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          borderBottom: `1px solid ${border}`,
          height: "60px",
        }}
      >
        <div className="flex items-center justify-between h-full">
          {/* Logo */}
          <Link
            href="/"
            onClick={(e) => handleNavClick(e, "/")}
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "19px",
              fontWeight: 600,
              color: logoColor,
              textDecoration: "none",
              letterSpacing: "0.04em",
              flexShrink: 0,
            }}
          >
            YESIDE KAZEEM
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => {
              const isActive = activeKey === link.key;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "var(--text-label)",
                    letterSpacing: "var(--tracking-nav)",
                    color: isActive ? activeColor : inactiveColor,
                    textDecoration: "none",
                    paddingBottom: "3px",
                    borderBottom: isActive
                      ? `1.5px solid ${activeColor}`
                      : "1.5px solid transparent",
                    transition: "color 0.2s, border-color 0.2s",
                  }}
                >
                  {link.label}
                </Link>
              );
            })}

            <a
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              className="yk-btn-primary"
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "11px",
                letterSpacing: "0.14em",
                color: "#ffffff",
                background: "#1B3A6B",
                padding: "9px 16px",
                textDecoration: "none",
                whiteSpace: "nowrap",
              }}
            >
              CONNECT ↗
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: "6px",
              width: "32px",
              height: "32px",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: "5px",
                width: "100%",
                height: "100%",
              }}
            >
              <span
                style={{
                  display: "block",
                  height: "1.5px",
                  background: iconColor,
                  width: "22px",
                  transformOrigin: "center",
                  transition: "transform 0.25s ease, opacity 0.2s",
                  transform: open ? "translateY(6.5px) rotate(45deg)" : "none",
                }}
              />
              <span
                style={{
                  display: "block",
                  height: "1.5px",
                  background: iconColor,
                  width: "14px",
                  transition: "opacity 0.2s",
                  opacity: open ? 0 : 1,
                }}
              />
              <span
                style={{
                  display: "block",
                  height: "1.5px",
                  background: iconColor,
                  width: "22px",
                  transformOrigin: "center",
                  transition: "transform 0.25s ease, opacity 0.2s",
                  transform: open ? "translateY(-6.5px) rotate(-45deg)" : "none",
                }}
              />
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile menu dropdown */}
      <div
        className="md:hidden fixed left-0 right-0 z-40 overflow-hidden"
        style={{
          top: "60px",
          background: isLight ? "rgba(255,255,255,0.98)" : "rgba(8,8,8,0.98)",
          backdropFilter: "blur(16px)",
          borderBottom: open ? `1px solid ${border}` : "none",
          maxHeight: open ? "340px" : "0px",
          transition: "max-height 0.3s ease",
        }}
      >
        <div className="px-6 py-6 flex flex-col gap-5">
          {links.map((link) => {
            const isActive = activeKey === link.key;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "var(--text-label)",
                  letterSpacing: "var(--tracking-nav)",
                  color: isActive ? activeColor : inactiveColor,
                  textDecoration: "none",
                }}
              >
                {link.label}
              </Link>
            );
          })}
          <a
            href={LINKEDIN}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "var(--text-label)",
              letterSpacing: "var(--tracking-label)",
              color: "#ffffff",
              background: "#1B3A6B",
              padding: "12px 20px",
              textDecoration: "none",
              width: "fit-content",
              marginTop: "4px",
            }}
          >
            CONNECT ON LINKEDIN ↗
          </a>
        </div>
      </div>
    </>
  );
}
