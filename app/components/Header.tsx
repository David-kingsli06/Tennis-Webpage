"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  BrandLogo,
  ChevronDownIcon,
  CloseIcon,
  MenuIcon,
} from "./Icons";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Sports", href: "#sports" },
  { label: "Facilities", href: "#membership" },
  { label: "Coaching", href: "#coaching" },
  { label: "Membership", href: "#membership" },
  { label: "About", href: "#about" },
] as const;

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (!menuOpen) {
      document.body.style.overflow = "";
      if (wasOpenRef.current) {
        menuButtonRef.current?.focus();
      }
      wasOpenRef.current = false;
      return;
    }

    wasOpenRef.current = true;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setMenuOpen(false);
        return;
      }

      if (e.key === "Tab" && overlayRef.current) {
        const focusable = Array.from(
          overlayRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="relative z-30 bg-[#dbe7f1] xl:bg-transparent xl:absolute xl:inset-x-0 xl:top-3">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 xl:px-20 h-16 flex items-center justify-between gap-4">
        <a
          href="#home"
          className="inline-flex items-center py-1 rounded-sm"
          aria-label="ARVION Athletic Club — Home"
        >
          <BrandLogo />
        </a>

        <nav
          aria-label="Primary"
          className="hidden xl:flex items-center gap-6 xl:gap-12"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-[15px] font-medium text-[#0b0b0b] py-2 transition-opacity duration-200 hover:opacity-65 whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden xl:flex items-center gap-3 xl:gap-6">
          <button
            type="button"
            className="inline-flex items-center gap-1.5 text-[15px] font-medium text-[#0b0b0b] min-h-[44px] px-2 rounded-sm transition-opacity duration-200 hover:opacity-65 cursor-pointer"
            aria-label="Language: English"
          >
            <span>EN</span>
            <ChevronDownIcon className="w-3.5 h-3.5" />
          </button>

          <a
            href="#membership"
            className="btn-navy !w-[152px] !h-[45px] !px-0 !text-[15px] whitespace-nowrap"
          >
            Join the Club
          </a>
        </div>

        <div className="flex xl:hidden items-center gap-3">
          <a
            href="#membership"
            className="btn-navy !h-[44px] !px-5 !text-[15px] whitespace-nowrap"
          >
            Join the Club
          </a>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-overlay"
            className="inline-flex items-center justify-center w-11 h-11 text-[#0b0b0b] rounded-md transition-opacity duration-200 hover:opacity-70 cursor-pointer"
          >
            <MenuIcon className="w-6 h-6" />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav-overlay"
          ref={overlayRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 bg-white flex flex-col justify-between px-5 md:px-10 py-4 xl:hidden"
        >
          <div className="h-12 flex items-center justify-between">
            <a
              href="#home"
              onClick={() => setMenuOpen(false)}
              aria-label="ARVION Athletic Club — Home"
            >
              <BrandLogo />
            </a>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex items-center justify-center w-11 h-11 text-[#0b0b0b] rounded-md transition-opacity duration-200 hover:opacity-70 cursor-pointer"
            >
              <CloseIcon className="w-6 h-6" />
            </button>
          </div>

          <nav aria-label="Mobile primary" className="flex flex-col gap-2 my-auto">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="text-[28px] font-bold tracking-[-0.02em] text-[#0b0b0b] py-2.5 min-h-[44px] flex items-center transition-opacity duration-200 hover:opacity-65"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="pt-6 pb-4 border-t border-[#e4e2e3] flex items-center justify-between gap-4">
            <button
              type="button"
              className="inline-flex items-center gap-1.5 text-[15px] font-medium text-[#0b0b0b] min-h-[44px] px-2 cursor-pointer"
              aria-label="Language: English"
            >
              <span>EN</span>
              <ChevronDownIcon className="w-3.5 h-3.5" />
            </button>
            <a
              href="#membership"
              onClick={() => setMenuOpen(false)}
              className="btn-navy flex-1 max-w-[220px]"
            >
              Join the Club
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
