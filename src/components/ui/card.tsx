import { cn } from "@/lib/utils";

export function Card({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-emerald-900/10 bg-white p-6 shadow-sm",
        className,
      )}
    >
      {children}
    </div>
  );
}