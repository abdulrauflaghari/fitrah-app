"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { mainNav } from "@/content/navigation";
import { cn } from "@/lib/utils";

type HomeNavbarProps = {
  /** Contact page: show Contact in the center nav (matches fitrah-academy.com/contact). */
  embedContactInNav?: boolean;
};

export function HomeNavbar({ embedContactInNav = false }: HomeNavbarProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const navItems = embedContactInNav
    ? [...mainNav, { label: "Contact", href: "/contact" }]
    : mainNav;

  return (
    <header className="relative z-50 w-full rounded-b-[32px] shadow-navbar">
      <div className="mx-auto max-w-[1280px] px-4 py-4 sm:px-8 sm:py-5 md:px-14 lg:px-[140px] lg:py-6">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold">
            <Image
              src="/svg/logo.svg"
              alt="Fitrah Academy"
              width={30}
              height={40}
              priority
            />
          </Link>

          <nav className="hidden flex-1 items-center justify-center gap-12 lg:flex">
            {navItems.map((item) => {
              const active =
                pathname === item.href ||
                (item.href === "/courses" && pathname.startsWith("/courses/"));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "text-[18px] transition-colors duration-200",
                    active
                      ? "rounded-t-[24px] rounded-b-[4px] border-b-2 border-gold bg-[rgba(13,35,24,0.1)] px-6 py-3 font-bold text-neutral-50"
                      : "text-neutral-100 hover:text-white",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {!embedContactInNav ? (
            <Link
              href="/contact"
              className={cn(
                "hidden h-[44px] w-32 items-center justify-center rounded-[3px] border-b-2 border-gold text-base font-bold text-neutral-50 transition-colors duration-200 hover:bg-gold/10 lg:flex",
                pathname === "/contact" && "bg-gold/10",
              )}
            >
              Contact
            </Link>
          ) : (
            <span className="hidden w-32 lg:block" aria-hidden />
          )}

          <button
            type="button"
            className="relative flex h-11 w-11 items-center justify-center text-neutral-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span
              className={cn(
                "absolute block h-[2px] w-6 bg-neutral-50 transition-all duration-300",
                open ? "rotate-45" : "-translate-y-[7px]",
              )}
            />
            <span
              className={cn(
                "absolute block h-[2px] w-6 bg-neutral-50 transition-all duration-300",
                open ? "opacity-0" : "scale-x-100 opacity-100",
              )}
            />
            <span
              className={cn(
                "absolute block h-[2px] w-6 bg-neutral-50 transition-all duration-300",
                open ? "-rotate-45" : "translate-y-[7px]",
              )}
            />
          </button>
        </div>

        <div
          id="mobile-nav"
          className={cn(
            "overflow-hidden transition-all duration-300 ease-in-out lg:hidden",
            open ? "pointer-events-auto max-h-[500px] opacity-100" : "pointer-events-none max-h-0 opacity-0",
          )}
        >
          <nav
            className="mt-4 flex flex-col items-center gap-5 border-t border-gold/20 py-6 sm:gap-6 sm:py-8"
            aria-label="Mobile"
          >
            {navItems.map((item) => {
              const active =
                pathname === item.href ||
                (item.href === "/courses" && pathname.startsWith("/courses/"));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "min-h-11 text-[18px] transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
                    active
                      ? "rounded-t-[24px] rounded-b-[4px] border-b-2 border-gold bg-[rgba(13,35,24,0.1)] px-6 py-3 font-bold text-neutral-50"
                      : "text-neutral-100 hover:text-white",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
            {!embedContactInNav ? (
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="flex h-[44px] w-32 items-center justify-center rounded-[3px] border-b-2 border-gold text-base font-bold text-neutral-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                Contact
              </Link>
            ) : null}
          </nav>
        </div>
      </div>
    </header>
  );
}