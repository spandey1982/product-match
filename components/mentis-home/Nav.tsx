"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { NAV_LINKS } from "@/lib/mentis-home/content";
import { EnquireLink } from "./EnquireLink";

export function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="mh-nav">
      <div className="mh-nav-in">
        <a href="#top" className="mh-brand" aria-label="Mentis, home">
          <Image src="/mentis/logo.svg" width={112} height={40} alt="Mentis" unoptimized priority />
        </a>
        <nav aria-label="Primary" className="mh-nav-links">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <EnquireLink className="mh-btn mh-btn-sm mh-nav-cta">Ask for early access</EnquireLink>
        <button
          type="button"
          className="mh-burger"
          aria-expanded={open}
          aria-controls="mh-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="mh-sr">{open ? "Close menu" : "Open menu"}</span>
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
            {open ? (
              <path d="M5 5 L19 19 M19 5 L5 19" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
            ) : (
              <path d="M4 7 H20 M4 12 H20 M4 17 H20" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>
      {open && (
        <nav id="mh-menu" aria-label="Mobile" className="mh-menu">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <EnquireLink className="mh-btn">Ask for early access</EnquireLink>
        </nav>
      )}
    </header>
  );
}

/**
 * Quiet persistent booking prompt on small screens once the hero has
 * scrolled away. Never a pop-up; hidden again while the enquiry section is
 * itself on screen.
 */
export function StickyCta() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const hero = document.getElementById("top");
    const enquire = document.getElementById("enquire");
    if (!hero) return;
    let heroOut = false;
    let enquireIn = false;
    const update = () => setShow(heroOut && !enquireIn);
    const a = new IntersectionObserver(([e]) => {
      heroOut = !e.isIntersecting;
      update();
    });
    const b = new IntersectionObserver(([e]) => {
      enquireIn = e.isIntersecting;
      update();
    });
    a.observe(hero);
    if (enquire) b.observe(enquire);
    return () => {
      a.disconnect();
      b.disconnect();
    };
  }, []);
  return (
    <div className={`mh-sticky ${show ? "is-show" : ""}`} inert={!show}>
      <EnquireLink className="mh-btn">Ask for early access</EnquireLink>
    </div>
  );
}
