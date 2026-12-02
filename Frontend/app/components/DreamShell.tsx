"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { usePathname } from "next/navigation";
import { navRooms, sceneImages } from "../data";

type DreamShellProps = {
  children: ReactNode;
};

const socialLinks = [
  { label: "YouTube", handle: "@DEV_Music_404", href: "https://www.youtube.com/@DEV_Music_404" },
  {
    label: "Spotify",
    handle: "DEV 404",
    href: "https://open.spotify.com/artist/7lvmTahHl3ViENKZrWjsG4?si=C1ryDQpsQ-K65d9NfRuMGw",
  },
  { label: "Facebook", handle: "Profile", href: "https://www.facebook.com/profile.php?id=61578195951086" },
  { label: "X", handle: "@dev_40435715", href: "https://x.com/dev_40435715" },
];

export function DreamShell({ children }: DreamShellProps) {
  const shellRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const currentPath = pathname === "/" ? pathname : pathname.replace(/\/$/, "");
  const [phase, setPhase] = useState<"idle" | "closing" | "opening">("opening");
  const [target, setTarget] = useState("DEV 404");

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 861px)");
    const closeOnDesktop = () => { if (desktop.matches) setMenuOpen(false); };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function handleKeys(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
      if (event.key === "Tab") {
        const controls = Array.from(headerRef.current?.querySelectorAll<HTMLButtonElement>("button") ?? []).filter((button) => button.getClientRects().length);
        const first = controls[0], last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    }
    window.addEventListener("keydown", handleKeys);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeys);
    };
  }, [menuOpen]);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const updateHeight = () => shellRef.current?.style.setProperty("--measured-nav-height", `${header.getBoundingClientRect().height}px`);
    const observer = new ResizeObserver(updateHeight);
    observer.observe(header);
    updateHeight();
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    setPhase("opening");
    const timer = window.setTimeout(() => setPhase("idle"), 640);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  function enterRoom(href: string, title: string) {
    setMenuOpen(false);
    if (href === currentPath || phase === "closing") {
      if (menuButtonRef.current?.getClientRects().length) menuButtonRef.current.focus();
      return;
    }

    window.history.scrollRestoration = "manual";
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    setTarget(title);
    setPhase("closing");
    window.setTimeout(() => {
      window.location.assign(href);
    }, 430);
  }

  return (
    <div ref={shellRef} className={`dev-shell ${currentPath === "/game" ? "game-shell" : ""} ${phase !== "idle" ? `is-${phase}` : ""}`}>
      <div className="signal-sky" aria-hidden="true" />
      <div className="scan-field" aria-hidden="true" />
      <div className="far-depth" aria-hidden="true">
        {sceneImages.slice(0, 5).map((image, index) => (
          <img
            alt=""
            key={image.id}
            src={image.src}
            style={{ "--i": index } as CSSProperties}
          />
        ))}
      </div>
      {menuOpen && <button className="mobile-menu-backdrop" aria-label="Close navigation" tabIndex={-1} onClick={() => { setMenuOpen(false); menuButtonRef.current?.focus(); }} />}
      <header ref={headerRef} className={`top-deck dial-deck ${menuOpen ? "mobile-menu-open" : ""}`}>
        <button
          className="brand-lock"
          onClick={() => enterRoom("/", "Home")}
          aria-label="Go to DEV 404 home"
        >
          <b>DEV 404</b>
        </button>
        <button ref={menuButtonRef} className="mobile-menu-toggle" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="site-navigation" onClick={() => setMenuOpen(!menuOpen)}>
          <span className="mobile-menu-glyph" aria-hidden="true"><i /><i /><i /></span>
        </button>
        <nav id="site-navigation" className="door-nav" aria-label="DEV 404 site tabs">
          {navRooms.map((room, index) => (
            <button
              key={room.id}
              className={currentPath === room.href ? "door-tab active" : "door-tab"}
              aria-current={currentPath === room.href ? "page" : undefined}
              onClick={() => enterRoom(room.href, room.title)}
              style={{ "--door-index": index } as CSSProperties}
            >
              <small>{String(index + 1).padStart(2, "0")}</small>
              <span>{room.title}</span>
            </button>
          ))}
        </nav>
      </header>
      <div className="world-perspective" inert={menuOpen}>
        <div className="page-plane">{children}</div>
      </div>
      <footer className="site-footer" aria-label="DEV 404 social links" inert={menuOpen}>
        <span className="footer-signal">Signal links</span>
        <nav>
          {socialLinks.map((link) => (
            <a href={link.href} key={link.label} target="_blank" rel="noreferrer">
              <b>{link.label}</b>
              <span>{link.handle}</span>
            </a>
          ))}
        </nav>
      </footer>
      <div className="door-transition" aria-hidden="true">
        <div className="door-slit" />
        <span>Entering {target}</span>
      </div>
    </div>
  );
}
