import Image from "next/image";
import Link from "next/link";
import { homeHero } from "@/content/home";
import { HomeNavbar } from "@/components/home/home-navbar";

export function HeroSection() {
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
              <div className="hero-fadeUp hero-show flex w-full items-center justify-center rounded-[24px] bg-[rgba(162,156,123,0.1)] px-4 py-4 min-[1200px]:hidden">
                <p className="text-center font-serif text-[22px] leading-relaxed text-gold sm:text-[26px]">
                  {arabicQuote}
                </p>
              </div>

              <div className="order-1 flex w-full flex-1 flex-col items-start gap-8 min-[1200px]:order-1 min-[1200px]:gap-16">
                <div
                  className="hero-fadeUp hero-show flex w-full flex-col gap-6 min-[1200px]:gap-8"
                  style={{ transitionDelay: "0.1s" }}
                >
                  <h1 className="text-[32px] leading-[120%] font-bold tracking-[-0.03em] text-neutral-50 sm:text-[38px] md:text-[44px] min-[1200px]:text-[45px]">
                    {title}
                    <br />
                    <span>{subtitle}</span>
                  </h1>
                  <div className="flex flex-col gap-4">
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
                  className="hero-fadeUp hero-show flex w-full flex-col gap-4 min-[1200px]:flex-row min-[1200px]:gap-8"
                  style={{ transitionDelay: "0.3s" }}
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
                  className="hero-fadeUp hero-show flex h-[97px] w-full items-center justify-center rounded-[24px] bg-[rgba(162,156,123,0.1)] px-4"
                  style={{ transitionDelay: "0.2s" }}
                >
                  <p className="text-center font-serif text-[32px] leading-relaxed text-gold">
                    {arabicQuote}
                  </p>
                </div>
                <div className="hero-float w-full pl-6">
                  <Image
                    src="/images/hero-student.png"
                    alt="Student reading the Quran"
                    width={319}
                    height={417}
                    className="h-auto w-full object-cover"
                    priority
                  />
                </div>
                <div className="relative mt-[-49px] flex w-full justify-center">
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