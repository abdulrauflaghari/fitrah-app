import type { Metadata } from "next";
import { NotFoundClient } from "@/components/not-found-client";
import { resolveRouteMeta } from "@/content/site-meta";

const notFoundMeta = resolveRouteMeta("/__not_found__");

export const metadata: Metadata = {
  title: { absolute: notFoundMeta.title },
  description: notFoundMeta.description,
};

export default function NotFound() {
  return <NotFoundClient />;
}