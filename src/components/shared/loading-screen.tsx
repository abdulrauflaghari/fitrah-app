type LoadingScreenProps = {
  label?: string;
};

/** Lightweight full-viewport loading state for Suspense boundaries. */
export function LoadingScreen({ label = "Loading…" }: LoadingScreenProps) {
  return (
    <div
      className="flex min-h-dvh items-center justify-center bg-cream text-sm text-neutral-400"
      role="status"
      aria-live="polite"
    >
      <span className="sr-only">{label}</span>
      <span aria-hidden>{label}</span>
    </div>
  );
}