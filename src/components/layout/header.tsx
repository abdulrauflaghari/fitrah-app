import Link from "next/link";
import { mainNav, siteConfig } from "@/content/navigation";

export function Header() {
  return (
    <header className="border-b border-emerald-900/10 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-4 sm:px-6">
        <Link href="/" className="text-lg font-semibold tracking-tight text-emerald-950">
          {siteConfig.name}
        </Link>
        <nav className="flex flex-wrap items-center gap-4 text-sm font-medium text-emerald-900/80 sm:gap-6">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-emerald-700"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}