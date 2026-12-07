import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Courses",
  description: "Explore Fitrah Academy programs.",
};

export default function CoursesPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-24 text-center">
      <h1 className="text-3xl font-bold text-primary">Courses</h1>
      <p className="mt-4 text-neutral-400">
        Course catalog page coming soon. View programs on the{" "}
        <Link href="/" className="text-gold underline">
          home page
        </Link>
        .
      </p>
    </main>
  );
}