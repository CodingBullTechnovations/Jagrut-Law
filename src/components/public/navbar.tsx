"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/practice-areas", label: "Practice Areas" },
  { href: "/associates", label: "Associates" },
  { href: "/blog", label: "Legal Resources" },
  { href: "/faqs", label: "FAQs" },
  { href: "/contact", label: "Contact" },
] as const;

/** Responsive navbar with scroll-aware styling and mobile drawer. */
export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileOpenPathname, setMobileOpenPathname] = useState<string | null>(null);
  const isMobileOpen = mobileOpen && mobileOpenPathname === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll(); // initial check
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll only while the mobile drawer is open, and always release it.
  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;

    if (isMobileOpen) {
      root.dataset.jlfScrollLock = "mobile-menu";
      body.dataset.jlfScrollLock = "mobile-menu";
      root.style.overflow = "hidden";
      body.style.overflow = "hidden";
      return () => {
        if (root.dataset.jlfScrollLock === "mobile-menu") {
          root.style.overflow = "";
          delete root.dataset.jlfScrollLock;
        }
        if (body.dataset.jlfScrollLock === "mobile-menu") {
          body.style.overflow = "";
          delete body.dataset.jlfScrollLock;
        }
      };
    }

    if (root.dataset.jlfScrollLock === "mobile-menu") {
      root.style.overflow = "";
      delete root.dataset.jlfScrollLock;
    }
    if (body.dataset.jlfScrollLock === "mobile-menu") {
      body.style.overflow = "";
      delete body.dataset.jlfScrollLock;
    }

    return () => {
      if (root.dataset.jlfScrollLock === "mobile-menu") {
        root.style.overflow = "";
        delete root.dataset.jlfScrollLock;
      }
      if (body.dataset.jlfScrollLock === "mobile-menu") {
        body.style.overflow = "";
        delete body.dataset.jlfScrollLock;
      }
    };
  }, [isMobileOpen]);

  const openMobile = useCallback(() => {
    setMobileOpenPathname(pathname);
    setMobileOpen(true);
  }, [pathname]);

  const closeMobile = useCallback(() => {
    setMobileOpen(false);
    setMobileOpenPathname(null);
  }, []);

  return (
    <>
      <nav
        className={`jlf-navbar${scrolled ? " jlf-navbar--scrolled" : ""}`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="jlf-container jlf-navbar__inner">
          <Link href="/" className="jlf-navbar__brand">
            Jagrut<span> Law</span>
          </Link>

          {/* Desktop links */}
          <div className="jlf-navbar__links">
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="jlf-navbar__link">
                {link.label}
              </Link>
            ))}
          </div>

          <Link href="/contact" className="jlf-btn jlf-btn--primary jlf-navbar__cta">
            Request Consultation
          </Link>

          {/* Mobile hamburger */}
          <button
            className="jlf-navbar__mobile-btn"
            onClick={openMobile}
            aria-label="Open navigation menu"
            type="button"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      <div
        className={`jlf-mobile-menu__overlay${isMobileOpen ? " jlf-mobile-menu__overlay--visible" : ""}`}
        onClick={closeMobile}
        aria-hidden="true"
      />

      {/* Mobile menu drawer */}
      <div
        className={`jlf-mobile-menu${isMobileOpen ? " jlf-mobile-menu--open" : ""}`}
        role="dialog"
        aria-modal={isMobileOpen}
        aria-label="Mobile navigation"
      >
        <button
          className="jlf-mobile-menu__close"
          onClick={closeMobile}
          aria-label="Close navigation menu"
          type="button"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        {NAV_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="jlf-mobile-menu__link"
            onClick={closeMobile}
          >
            {link.label}
          </Link>
        ))}

        <Link href="/contact" className="jlf-btn jlf-btn--primary" onClick={closeMobile}>
          Request Consultation
        </Link>
      </div>
    </>
  );
}
