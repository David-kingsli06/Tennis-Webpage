import React from "react";
import {
  BrandLogo,
  InstagramIcon,
  LinkedInIcon,
  YouTubeIcon,
} from "./Icons";

export function Footer() {
  return (
    <footer className="mt-24 bg-[#0b2545] text-white w-full">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-20 pt-[72px] pb-10">
        {/* Row 1: Brand block & 4 link columns */}
        <div className="flex flex-col lg:flex-row lg:justify-between gap-12 lg:gap-16">
          <div className="max-w-[300px]">
            <a
              href="#home"
              className="inline-block focus-light rounded-sm"
              aria-label="ARVION Athletic Club — Back to top"
            >
              <BrandLogo light />
            </a>
            <p className="mt-4 text-[16px] leading-[1.5] text-white/70">
              Where movement becomes performance.
            </p>
            <div className="mt-6">
              <a href="#membership" className="btn-white focus-light">
                Join the Club
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10 lg:gap-12">
            <div>
              <h3 className="text-[13px] font-semibold uppercase tracking-[0.16em] text-white/60">
                CLUB
              </h3>
              <ul className="mt-4 space-y-3 text-[16px] text-white/85">
                <li>
                  <a
                    href="#about"
                    className="focus-light transition-colors duration-200 hover:text-white"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="#coaching"
                    className="focus-light transition-colors duration-200 hover:text-white"
                  >
                    Coaching
                  </a>
                </li>
                <li>
                  <a
                    href="#membership"
                    className="focus-light transition-colors duration-200 hover:text-white"
                  >
                    Facilities
                  </a>
                </li>
                <li>
                  <a
                    href="#membership"
                    className="focus-light transition-colors duration-200 hover:text-white"
                  >
                    Membership
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[13px] font-semibold uppercase tracking-[0.16em] text-white/60">
                PROGRAMS
              </h3>
              <ul className="mt-4 space-y-3 text-[16px] text-white/85">
                <li>
                  <a
                    href="#sports"
                    className="focus-light transition-colors duration-200 hover:text-white"
                  >
                    Tennis
                  </a>
                </li>
                <li>
                  <a
                    href="#sports"
                    className="focus-light transition-colors duration-200 hover:text-white"
                  >
                    Strength &amp; Conditioning
                  </a>
                </li>
                <li>
                  <a
                    href="#sports"
                    className="focus-light transition-colors duration-200 hover:text-white"
                  >
                    Athletic Development
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[13px] font-semibold uppercase tracking-[0.16em] text-white/60">
                VISIT
              </h3>
              <ul className="mt-4 space-y-3 text-[16px] text-white/85">
                <li>1200 Baseline Avenue</li>
                <li>Open daily 6:00 – 22:00</li>
              </ul>
            </div>

            <div>
              <h3 className="text-[13px] font-semibold uppercase tracking-[0.16em] text-white/60">
                CONTACT
              </h3>
              <ul className="mt-4 space-y-3 text-[16px] text-white/85">
                <li>
                  <a
                    href="mailto:hello@arvion.club"
                    className="focus-light transition-colors duration-200 hover:text-white"
                  >
                    hello@arvion.club
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+15550142200"
                    className="focus-light transition-colors duration-200 hover:text-white"
                  >
                    +1 (555) 014-2200
                  </a>
                </li>
              </ul>
              <div className="mt-5 flex items-center gap-3">
                <a
                  href="#"
                  aria-label="ARVION on Instagram"
                  className="focus-light relative inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/25 text-white/85 transition-colors duration-200 hover:text-white hover:border-white/60 after:absolute after:-inset-[2px]"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  aria-label="ARVION on YouTube"
                  className="focus-light relative inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/25 text-white/85 transition-colors duration-200 hover:text-white hover:border-white/60 after:absolute after:-inset-[2px]"
                >
                  <YouTubeIcon className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  aria-label="ARVION on LinkedIn"
                  className="focus-light relative inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/25 text-white/85 transition-colors duration-200 hover:text-white hover:border-white/60 after:absolute after:-inset-[2px]"
                >
                  <LinkedInIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Row 2: Giant ARVION wordmark across full content width */}
        <div className="mt-14 md:mt-16" aria-hidden="true">
          <svg
            viewBox="0 0 1280 235"
            className="block w-full h-auto select-none overflow-visible"
          >
            <text
              x="0"
              y="212"
              textLength="1280"
              lengthAdjust="spacingAndGlyphs"
              fill="rgba(255, 255, 255, 0.08)"
              fontSize="270"
              fontWeight="800"
              style={{
                fontFamily: "var(--font-inter-tight), 'Inter Tight', sans-serif",
                textTransform: "uppercase",
              }}
            >
              ARVION
            </text>
          </svg>
        </div>

        {/* Row 3: Copyright & legal links */}
        <div className="mt-8 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-[14px] text-white/60">
          <p>&copy; 2026 ARVION Athletic Club</p>
          <div className="flex items-center gap-2">
            <a
              href="#"
              className="focus-light transition-colors duration-200 hover:text-white"
            >
              Privacy Policy
            </a>
            <span aria-hidden="true">&middot;</span>
            <a
              href="#"
              className="focus-light transition-colors duration-200 hover:text-white"
            >
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
