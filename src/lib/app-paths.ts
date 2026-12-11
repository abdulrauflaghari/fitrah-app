const STATIC_PATHS = new Set([
  "/",
  "/about",
  "/courses",
  "/pricing",
  "/contact",
]);

/** Maps optional catch-all `slug` segments to a pathname. */
export function pathnameFromSlug(slug?: string[]): string {
  if (!slug?.length) {
    return "/";
  }
  return `/${slug.map((segment) => decodeURIComponent(segment)).join("/")}`;
}

/**
 * Paths served by the React Router map (including any single-segment /courses/:slug).
 * Unknown multi-segment paths (e.g. /foo/bar) are rejected for a real HTTP 404.
 */
export function isValidAppPath(pathname: string): boolean {
  if (STATIC_PATHS.has(pathname)) {
    return true;
  }

  const courseMatch = pathname.match(/^\/courses\/([^/]+)$/);
  if (!courseMatch) {
    return false;
  }

  const slug = courseMatch[1];
  if (!slug || slug.includes("..")) {
    return false;
  }

  return true;
}