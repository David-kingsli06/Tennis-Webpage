import React from "react";
import Image from "next/image";

export function PhilosophySection() {
  return (
    <section
      id="about"
      data-reveal=""
      className="scroll-mt-20 mt-9 max-w-[1440px] mx-auto px-5 md:px-10 lg:px-20"
    >
      <div className="flex flex-col xl:flex-row xl:items-start xl:justify-between gap-8 xl:gap-12">
        <div>
          <p className="section-eyebrow">OUR PHILOSOPHY</p>
          <h2 className="section-headline mt-[14px]">
            Built Around Movement.
            <br />
            Driven by Performance.
          </h2>
          <p className="section-body mt-4 max-w-[450px]">
            We bring together professional coaching, thoughtfully designed
            facilities, and a community dedicated to achieving more through
            sport.
          </p>
        </div>

        <div className="w-full xl:w-[647px] xl:shrink-0">
          <div className="relative w-full aspect-[1025/428] xl:aspect-auto xl:h-[269px] overflow-hidden rounded-[2px]">
            <Image
              src="/images/court-shadow.jpg"
              alt="Shadow of a tennis player holding a racket cast across a blue hard court"
              fill
              sizes="(max-width: 1279px) 100vw, 647px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
