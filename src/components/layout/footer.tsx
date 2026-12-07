import Link from "next/link";
import { mainNav, siteConfig } from "@/content/navigation";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-emerald-900/10 bg-emerald-950 text-emerald-50">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
        <div>
          <p className="text-lg font-semibold">{siteConfig.name}</p>
          <p className="mt-2 text-sm text-emerald-100/80">{siteConfig.tagline}</p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-emerald-200">
            Explore
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="text-sm">
          <p className="font-semibold text-emerald-200">Contact</p>
          <p className="mt-3">{siteConfig.contactEmail}</p>
          <p>{siteConfig.phone}</p>
          <p>{siteConfig.location}</p>
        </div>
      </div>
      <div className="border-t border-emerald-800 px-4 py-4 text-center text-xs text-emerald-200/70">
        © 2026 {siteConfig.name}. Frontend rebuild in progress.
      </div>
    </footer>
  );
}