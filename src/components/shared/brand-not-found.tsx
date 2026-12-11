"use client";

import Image from "next/image";
import Link from "next/link";
import { HomeNavbar } from "@/components/home/home-navbar";
import { cn } from "@/lib/utils";
import { useMountReveal } from "@/hooks/use-mount-reveal";

type BrandNotFoundProps = {
  title?: string;
  description?: string;
};

/** Shared branded 404 used by Next `not-found` and in-app unknown routes. */
export function BrandNotFound({
  title = "Page not found",
  description = "This page is not part of the Fitrah Academy site map.",
}: BrandNotFoundProps) {
  const ready = useMountReveal();

  return (
    <section
      className="relative flex min-h-[min(100dvh,640px)] w-full flex-col rounded-b-[32px]"
      aria-labelledby="brand-not-found-heading"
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
        <div className="flex flex-grow items-center justify-center px-4 py-16 sm:px-8">
          <div
            className={cn(
              "hero-fadeUp flex max-w-xl flex-col items-center text-center",
              ready && "hero-show",
            )}
          >
            <p className="text-sm font-semibold tracking-wide text-gold uppercase">
              404
            </p>
            <h1
              id="brand-not-found-heading"
              className="mt-3 text-[32px] leading-[120%] font-bold text-neutral-50 sm:text-[40px]"
            >
              {title}
            </h1>
            <p className="mt-4 text-[15px] leading-[150%] text-neutral-100 sm:text-[17px]">
              {description}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/"
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-gold px-6 text-sm font-bold text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                Back to home
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-gold/70 px-6 text-sm font-semibold text-neutral-50 hover:bg-gold/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                Contact us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}