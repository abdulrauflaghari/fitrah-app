import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonProps = {
  href?: string;
  variant?: "primary" | "outline";
  className?: string;
  children: React.ReactNode;
};

const variants = {
  primary:
    "bg-emerald-700 text-white hover:bg-emerald-800",
  outline:
    "border border-emerald-700 text-emerald-800 hover:bg-emerald-50",
};

export function Button({
  href,
  variant = "primary",
  className,
  children,
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-colors",
    variants[variant],
    className,
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return <button type="button" className={classes}>{children}</button>;
}