"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { NAV_LINKS, PROGRAMS, SITE, type ProgramId } from "@/lib/data";
import { scrollToId } from "@/lib/dscr";

const SECTION_IDS = ["programs", ...NAV_LINKS.map((l) => l.id), "quote"];

type Props = {
  onQuote: () => void;
  onProgram: (id: ProgramId) => void;
  links: typeof NAV_LINKS;
};

export default function Nav({ onQuote, onProgram, links }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const dropRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-35% 0px -60% 0px" }
    );
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setDropOpen(false);
      }
    };
    const onClick = (e: globalThis.MouseEvent) => {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) setDropOpen(false);
    };
    const onResize = () => window.innerWidth > 1040 && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const go = (id: string) => (e: MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    setDropOpen(false);
    scrollToId(id);
  };
  const pickProgram = (id: ProgramId) => () => {
    setMenuOpen(false);
    setDropOpen(false);
    onProgram(id);
  };
  const quote = () => {
    setMenuOpen(false);
    onQuote();
  };

  return (
    <header className={"nav" + (scrolled ? " is-scrolled" : "")}>
      <div className="wrap nav-row">
        <a href="#top" className="nav-logo" onClick={go("top")} aria-label="Grit Loans home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="Grit Loans. Real Estate Investor Financing." width={900} height={300} />
        </a>

        <nav className="nav-links" aria-label="Main">
          <div className="drop" ref={dropRef}>
            <button type="button" className={"nav-link drop-btn" + (active === "programs" ? " is-active" : "")}
              aria-expanded={dropOpen} aria-controls="programs-menu" onClick={() => setDropOpen((v) => !v)}>
              Loan Programs
              <svg width="10" height="6" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
            </button>
            {dropOpen && (
              <ul className="drop-menu" id="programs-menu">
                {PROGRAMS.map((p) => (
                  <li key={p.id}>
                    <button type="button" onClick={pickProgram(p.id)}>{p.short}</button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          {links.map((l) => (
            <a key={l.id} href={"#" + l.id} className={"nav-link" + (active === l.id ? " is-active" : "")} onClick={go(l.id)}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="nav-end">
          <a className="nav-phone" href={"tel:" + SITE.phone.replace(/\D/g, "")}>
            <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.58 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1.02z" /></svg>
            {SITE.phone}
          </a>
          <button type="button" className="btn btn-green nav-cta" onClick={quote}>Get a Quote</button>
          <button type="button" className="burger" aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen((v) => !v)}>
            <span className={"burger-lines" + (menuOpen ? " is-open" : "")} aria-hidden="true"><i /><i /><i /></span>
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={"mobile-menu" + (menuOpen ? " is-open" : "")} hidden={!menuOpen}>
        <div className="wrap">
          <p className="mobile-label">Loan Programs</p>
          <ul className="mobile-programs">
            {PROGRAMS.map((p) => (
              <li key={p.id}><button type="button" onClick={pickProgram(p.id)}>{p.short}</button></li>
            ))}
          </ul>
          <ul className="mobile-links">
            {links.map((l) => (
              <li key={l.id}><a href={"#" + l.id} onClick={go(l.id)}>{l.label}</a></li>
            ))}
          </ul>
          <p className="mobile-contact">{SITE.phone} <span>·</span> {SITE.email}</p>
          <button type="button" className="btn btn-green btn-block" onClick={quote}>Get a Quote</button>
        </div>
      </div>
    </header>
  );
}
