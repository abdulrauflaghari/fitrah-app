"use client";

import { BrandNotFound } from "@/components/shared/brand-not-found";
import { HomeFooter } from "@/components/home/home-footer";
import { WhatsAppFloat } from "@/components/home/whatsapp-float";

/** Next.js `not-found` UI — no React Router required. */
export function NotFoundClient() {
  return (
    <>
      <WhatsAppFloat />
      <BrandNotFound />
      <HomeFooter />
    </>
  );
}