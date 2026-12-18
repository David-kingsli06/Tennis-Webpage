import React from "react";
import Image from "next/image";
import { ArrowRightIcon } from "./Icons";

export function MembershipSection() {
  return (
    <section
      id="membership"
      data-reveal=""
      className="scroll-mt-20 mt-[34px] max-w-[1440px] mx-auto px-5 md:px-10 lg:px-20"
    >
      <div className="flex flex-col xl:flex-row xl:items-end xl:justify-between gap-8 xl:gap-12">
        <div className="xl:pb-1">
          <p className="section-eyebrow">MEMBERSHIP &amp; FACILITIES</p>
          <h2 className="section-headline mt-[14px]">
            A Complete
            <br />
            Sports Experience.
          </h2>
          <p className="section-body mt-4 max-w-[350px]">
            World-class facilities, expert coaching, and a supportive community
            — everything you need to train, play, and perform at your best.
          </p>
          <div className="mt-7">
            <a href="#" className="btn-navy">
              <span>Explore Membership</span>
              <ArrowRightIcon className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="w-full xl:w-[747px] xl:shrink-0">
          <div className="relative w-full h-[220px] md:h-[250px] overflow-hidden rounded-[2px]">
            <Image
              src="/images/facility.jpg"
              alt="Exterior of the ARVION Athletic Club modern concrete and glass training pavilion beside blue tennis courts"
              fill
              sizes="(max-width: 1279px) 100vw, 747px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
