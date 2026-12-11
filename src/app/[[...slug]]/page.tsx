import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { LoadingScreen } from "@/components/shared/loading-screen";
import ClientAppLoader from "@/frontend/ClientAppLoader.jsx";
import { defaultOpenGraph, resolveRouteMeta } from "@/content/site-meta";
import { isValidAppPath, pathnameFromSlug } from "@/lib/app-paths";

export const instant = false;

type CatchAllPageProps = {
  params: Promise<{ slug?: string[] }>;
};

export async function generateMetadata({
  params,
}: CatchAllPageProps): Promise<Metadata> {
  const { slug } = await params;
  const pathname = pathnameFromSlug(slug);
  const meta = resolveRouteMeta(pathname);

  return {
    title: { absolute: meta.title },
    description: meta.description,
    openGraph: {
      title: meta.title,
      description: meta.description,
      siteName: defaultOpenGraph.siteName,
      type: defaultOpenGraph.type,
      locale: defaultOpenGraph.locale,
      url: pathname,
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
    },
  };
}

export default async function CatchAllPage({ params }: CatchAllPageProps) {
  const { slug } = await params;
  const pathname = pathnameFromSlug(slug);

  if (!isValidAppPath(pathname)) {
    notFound();
  }

  return (
    <Suspense fallback={<LoadingScreen />}>
      <ClientAppLoader />
    </Suspense>
  );
}