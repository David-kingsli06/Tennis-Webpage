import React from "react";
import { ArrowRightIcon } from "./Icons";

/* Letter placement in the 2286×1202 hero stage (translate-x, horizontal scale). */
const HERO_LETTERS = [
  { char: "A", tx: 127, sx: 0.88 },
  { char: "R", tx: 519.8, sx: 0.88 },
  { char: "V", tx: 880, sx: 0.88 },
  { char: "I", tx: 1273.7, sx: 0.831 },
  { char: "O", tx: 1388.1, sx: 0.918 },
  { char: "N", tx: 1787.8, sx: 0.9365 },
] as const;

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative w-full flex flex-col xl:block xl:aspect-[2286/1202] xl:overflow-hidden"
    >
      {/* Headline & subcopy: stacked on mobile/tablet, overlaid on desktop */}
      <div className="order-1 bg-gradient-to-b from-[#dbe7f1] to-[#f7f7f7] px-5 md:px-10 pt-5 pb-7 xl:bg-none xl:p-0 xl:order-none xl:absolute xl:inset-x-0 xl:top-[16.5%] xl:z-10 xl:pointer-events-none">
        <div className="max-w-[1440px] mx-auto xl:px-20">
          <div className="xl:pointer-events-auto max-w-[460px]">
            <h1 className="hero-fade-up hero-delay-1 text-[clamp(28px,2.65vw,38px)] font-bold tracking-[-0.02em] leading-[1.12] text-[#0b0b0b]">
              <span className="sr-only">ARVION Athletic Club — </span>
              Where Movement
              <br />
              Becomes Performance.
            </h1>
            <p className="hero-fade-up hero-delay-2 mt-[14px] text-[17px] leading-[1.4] text-[#2f3a45] max-w-[340px]">
              A modern sports destination built around movement, professional
              coaching, and a community that inspires you to perform.
            </p>
          </div>
        </div>
      </div>

      {/* Layered SVG stage: court background -> ARVION word -> player foreground */}
      <div className="order-2 w-full xl:order-none xl:absolute xl:inset-0 xl:h-full">
        <svg
          viewBox="0 0 2286 1202"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
          className="block w-full aspect-[2286/1202] xl:h-full select-none"
        >
          <image href="/images/hero-court.jpg" width="2286" height="1202" />
          {/* Each letter is fitted to the exact box of the letter it replaces so that
              the "I" ends precisely where the arm layer begins (arm sits in front). */}
          <g
            fill="#ffffff"
            fontSize="590"
            fontWeight="800"
            className="hero-fade-up"
            style={{
              fontFamily: "var(--font-inter-tight), 'Inter Tight', sans-serif",
            }}
          >
            {HERO_LETTERS.map((l) => (
              <text
                key={l.char + l.tx}
                x="0"
                y="0"
                transform={`translate(${l.tx} 952) scale(${l.sx} 1)`}
              >
                {l.char}
              </text>
            ))}
          </g>
          <image
            href="/images/hero-player-front.png"
            width="2286"
            height="1202"
          />
        </svg>
      </div>

      {/* Glass feature cards: navy band on mobile/tablet, overlaid bottom-left on desktop */}
      <div className="order-3 bg-[#0b2545] px-5 md:px-10 py-6 xl:bg-transparent xl:p-0 xl:order-none xl:absolute xl:inset-x-0 xl:bottom-[6.5%] xl:z-10 xl:pointer-events-none">
        <div className="max-w-[1440px] mx-auto xl:px-20">
          <div className="hero-fade-up hero-delay-3 grid grid-cols-1 min-[480px]:grid-cols-2 gap-4 xl:flex xl:flex-row xl:gap-[21px] xl:pointer-events-auto">
            <a
              href="#coaching"
              className="hero-glass-card focus-light w-full xl:w-[223px] h-[95px] p-[18px] flex flex-col justify-between text-white"
            >
              <span className="text-[17px] font-medium leading-[1.2]">
                Professional
                <br />
                Coaching
              </span>
              <span className="self-end hero-glass-arrow">
                <ArrowRightIcon className="w-4 h-4" />
              </span>
            </a>

            <a
              href="#sports"
              className="hero-glass-card focus-light w-full xl:w-[223px] h-[95px] p-[18px] flex flex-col justify-between text-white"
            >
              <span className="text-[17px] font-medium leading-[1.2]">
                Athletic
                <br />
                Performance
              </span>
              <span className="self-end hero-glass-arrow">
                <ArrowRightIcon className="w-4 h-4" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
