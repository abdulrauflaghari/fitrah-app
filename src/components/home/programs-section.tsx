import { courseCatalog } from "@/content/course-catalog";
import { ProgramCourseCard } from "@/components/courses/program-course-card";

const corePrograms = courseCatalog.filter((course) => course.kind === "core");

export function ProgramsSection() {
  return (
    <section
      className="relative w-full overflow-hidden rounded-[48px] bg-primary py-24"
      aria-labelledby="core-programs-heading"
    >
      <div
        className="absolute inset-0 z-0 bg-[url('/svg/hero-pattern.svg')] bg-cover bg-center"
        aria-hidden
      />
      <div className="relative z-10 mx-auto flex max-w-[1192px] flex-col items-center gap-12 px-6 md:px-12 lg:px-[120px]">
        <div className="flex flex-col items-center gap-3 text-center">
          <h2
            id="core-programs-heading"
            className="programs-fadeUp programs-show text-[48px] leading-[40px] font-bold text-neutral-50"
          >
            Core Programs
          </h2>
          <p
            className="programs-fadeUp programs-show text-[22px] leading-[150%] text-neutral-100"
            style={{ transitionDelay: "0.1s" }}
          >
            Explore our structured Quran and Islamic learning programs designed for all
            levels.
          </p>
        </div>

        <div className="programs-grid">
          {corePrograms.map((program, index) => (
            <ProgramCourseCard
              key={program.id}
              course={program}
              delay={`${index * 0.08}s`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
