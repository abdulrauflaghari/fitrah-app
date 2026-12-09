"use client";

import Image from "next/image";
import Link from "next/link";
import { homeHero } from "@/content/home";
import { HomeNavbar } from "@/components/home/home-navbar";
import { ArabicAyah } from "@/components/shared/arabic-ayah";
import { useMountReveal } from "@/hooks/use-mount-reveal";
import { cn } from "@/lib/utils";

export function HeroSection() {
  const ready = useMountReveal();
  const { arabicQuote, title, subtitle, description, trustLine, activeStudents } =
    homeHero;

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
            <div className="flex w-full flex-col items-center gap-8 md:gap-10 min-[1200px]:flex-row min-[1200px]:gap-12">
              <div
                className={cn(
                  "hero-fadeUp flex w-full items-center justify-center min-[1200px]:hidden",
                  ready && "hero-show",
                )}
                style={{ transitionDelay: "0.05s" }}
              >
                <ArabicAyah
                  text={arabicQuote}
                  active={ready}
                  size="sm"
                  baseDelay={0.2}
                  wordStagger={0.1}
                />
              </div>

              <div className="order-1 flex w-full flex-1 flex-col items-start gap-8 min-[1200px]:order-1 min-[1200px]:gap-16">
                <div className="flex w-full flex-col gap-6 min-[1200px]:gap-8">
                  <h1 className="text-[32px] leading-[120%] font-bold tracking-[-0.03em] text-neutral-50 sm:text-[38px] md:text-[44px] min-[1200px]:text-[45px]">
                    <span
                      className={cn("hero-headingLine", ready && "hero-show")}
                      style={{ transitionDelay: "0.12s" }}
                    >
                      {title}
                    </span>
                    <span
                      className={cn("hero-headingLine", ready && "hero-show")}
                      style={{ transitionDelay: "0.22s" }}
                    >
                      {subtitle}
                    </span>
                  </h1>
                  <div
                    className={cn(
                      "hero-fadeUp flex w-full flex-col gap-4",
                      ready && "hero-show",
                    )}
                    style={{ transitionDelay: "0.32s" }}
                  >
                    <p className="text-[15px] leading-[150%] text-neutral-100 sm:text-[16px] min-[1200px]:text-[18px]">
                      {description}
                    </p>
                    <div className="flex items-center gap-4">
                      <Image
                        src="/svg/check-icon.svg"
                        alt=""
                        width={28}
                        height={32}
                        aria-hidden
                      />
                      <b className="text-[14px] text-neutral-50 sm:text-[15px] min-[1200px]:text-[16px]">
                        {trustLine}
                      </b>
                    </div>
                  </div>
                </div>

                <div
                  className={cn(
                    "hero-fadeUp flex w-full flex-col gap-4 min-[1200px]:flex-row min-[1200px]:gap-8",
                    ready && "hero-show",
                  )}
                  style={{ transitionDelay: "0.45s" }}
                >
                  <Link href="/contact" className="w-full min-[1200px]:w-auto">
                    <button
                      type="button"
                      className="hero-cta flex h-[56px] w-full cursor-pointer items-center justify-center rounded-[12px] bg-gold text-[16px] font-bold text-neutral-50 min-[1200px]:h-[70px] min-[1200px]:w-[395px] min-[1200px]:text-[18px]"
                    >
                      Contact US
                    </button>
                  </Link>
                  <Link href="/pricing" className="w-full min-[1200px]:w-auto">
                    <button
                      type="button"
                      className="hero-cta flex h-[56px] w-full cursor-pointer items-center justify-center rounded-[12px] border border-gold bg-[rgba(162,156,123,0.1)] text-[16px] font-bold text-gold min-[1200px]:h-[70px] min-[1200px]:w-[175px] min-[1200px]:text-[18px]"
                    >
                      Our Plans
                    </button>
                  </Link>
                </div>
              </div>

              <div className="order-2 hidden w-[367px] shrink-0 flex-col items-center gap-6 pt-4 min-[1200px]:flex">
                <div
                  className={cn(
                    "hero-fadeUp flex w-full items-center justify-center",
                    ready && "hero-show",
                  )}
                  style={{ transitionDelay: "0.2s" }}
                >
                  <ArabicAyah
                    text={arabicQuote}
                    active={ready}
                    size="lg"
                    baseDelay={0.35}
                    wordStagger={0.12}
                  />
                </div>
                <div
                  className={cn("hero-imageReveal w-full pl-6", ready && "hero-show")}
                  style={{ transitionDelay: "0.38s" }}
                >
                  <div className="hero-float w-full">
                    <Image
                      src="/images/hero-student.png"
                      alt="Student reading the Quran"
                      width={319}
                      height={417}
                      className="h-auto w-full object-cover"
                      priority
                    />
                  </div>
                </div>
                <div
                  className={cn(
                    "hero-fadeUp relative mt-[-49px] flex w-full justify-center",
                    ready && "hero-show",
                  )}
                  style={{ transitionDelay: "0.55s" }}
                >
                  <div className="relative h-[106px] w-[367px]">
                    <Image
                      src="/svg/badge-vector.svg"
                      alt=""
                      fill
                      className="object-contain"
                      aria-hidden
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <b className="text-[18px] text-primary">Active Students</b>
                      <span className="hero-badgeNumber text-[32px] font-bold text-neutral-50">
                        {activeStudents}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}