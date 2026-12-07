"use client";

import Image from "next/image";
import { aboutHero } from "@/content/about";
import { HomeNavbar } from "@/components/home/home-navbar";

export function AboutHeroSection() {
  const scrollToPurpose = () => {
    document.getElementById("purpose-heading")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="relative flex min-h-[100dvh] w-full flex-col rounded-b-[32px]"
      aria-label="Hero section"
    >
      <div className="absolute inset-0 z-0 overflow-hidden rounded-b-[32px] [background:linear-gradient(149.79deg,#034845,#0f302e_50%,#1c4e4c)]">
        <div className="absolute -top-[200px] -right-[200px] h-[600px] w-[600px] rounded-full border border-[rgba(162,156,123,0.25)]" />
        <div className="absolute -bottom-[100px] -left-[100px] h-[300px] w-[300px] rounded-full border border-[rgba(162,156,123,0.25)]" />
      </div>
      <div className="absolute inset-0 z-[1]" aria-hidden>
        <Image src="/svg/hero-pattern.svg" alt="" fill className="object-cover" />
      </div>

      <div className="relative z-10 flex w-full flex-grow flex-col">
        <HomeNavbar />

        <div className="flex flex-grow items-start min-[1200px]:items-center">
          <div className="mx-auto w-full max-w-[1280px] px-4 pt-8 pb-12 sm:px-8 md:px-12 min-[1200px]:px-[120px] min-[1200px]:pt-10 min-[1200px]:pb-0">
            <div className="flex flex-col items-center gap-6 py-8 text-center min-[1200px]:py-0">
              <h1 className="text-[32px] leading-[120%] font-bold text-neutral-50 sm:text-[38px] md:text-[44px] min-[1200px]:text-[56px]">
                {aboutHero.title}{" "}
                <span className="text-gold">{aboutHero.highlight}</span> {aboutHero.titleEnd}
              </h1>
              <p className="max-w-[680px] text-[15px] leading-[150%] text-neutral-100 sm:text-[16px] min-[1200px]:text-[18px]">
                {aboutHero.description}
              </p>
              <button
                type="button"
                className="mt-4 flex cursor-pointer flex-col items-center gap-2"
                aria-label="Scroll down"
                onClick={scrollToPurpose}
              >
                <span className="text-[16px] text-neutral-50">Explore About Us</span>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  className="hero-bounce"
                  aria-hidden
                >
                  <path
                    d="M6 9l6 6 6-6"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}