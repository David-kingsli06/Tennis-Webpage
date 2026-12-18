import React from "react";
import Image from "next/image";
import { ArrowRightIcon } from "./Icons";

const PROGRAMS = [
  {
    title: "Tennis",
    src: "/images/program-tennis.jpg",
    alt: "Tennis ball resting on a blue court baseline in warm sunlight",
    spanClass: "md:col-span-2 lg:col-span-1",
    sizes: "(max-width: 1023px) 100vw, 467px",
  },
  {
    title: "Strength & Conditioning",
    src: "/images/program-strength.jpg",
    alt: "Athlete performing a heavy kettlebell deadlift in the gym",
    spanClass: "",
    sizes: "(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 390px",
  },
  {
    title: "Athletic Development",
    src: "/images/program-athletic.jpg",
    alt: "Sprinter driving forward along an outdoor concrete training track",
    spanClass: "",
    sizes: "(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 389px",
  },
] as const;

export function ProgramsSection() {
  return (
    <section
      id="sports"
      data-reveal=""
      className="scroll-mt-20 mt-[75px] max-w-[1440px] mx-auto px-5 md:px-10 lg:px-20"
    >
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 lg:gap-12">
        <div>
          <p className="section-eyebrow">SPORTS PROGRAMS</p>
          <h2 className="section-headline mt-[14px]">
            Find Your Game.
            <br />
            Build Your Strength.
          </h2>
        </div>

        <p className="section-body max-w-[472px]">
          A diverse range of sports and training programs designed
          <br className="hidden lg:block" /> to improve skills, build fitness, and
          unlock your potential.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[467fr_390fr_389fr] gap-4">
        {PROGRAMS.map((program) => (
          <a
            key={program.title}
            href="#membership"
            className={`program-card group relative block h-[220px] md:h-[247px] overflow-hidden rounded-[2px] ${program.spanClass}`}
          >
            <Image
              src={program.src}
              alt={program.alt}
              fill
              sizes={program.sizes}
              className="program-card-img object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-black/45 to-transparent"
            />
            <div className="absolute left-7 bottom-7 right-7 flex items-center justify-between gap-3 text-white">
              <span className="text-[17px] font-medium leading-[1.2]">
                {program.title}
              </span>
              <span className="program-card-arrow shrink-0">
                <ArrowRightIcon className="w-4 h-4" />
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
