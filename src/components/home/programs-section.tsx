import Image from "next/image";
import { programs } from "@/content/home";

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
          {programs.map((program, index) => (
            <ProgramCard
              key={program.id}
              program={program}
              delay={`${index * 0.08}s`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProgramCard({
  program,
  delay,
}: {
  program: (typeof programs)[0];
  delay: string;
}) {
  return (
    <div
      className="programs-card programs-show"
      style={{ transitionDelay: delay }}
    >
      <div className="programs-imageWrapper">
        <Image
          src={program.image}
          alt={program.title}
          fill
          className="programs-cardImg"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 516px"
        />
        <span className="programs-badge">{program.badge}</span>
      </div>
      <div className="programs-content">
        <h3 className="programs-title">{program.title}</h3>
        <ul className="programs-features">
          {program.benefits.map((benefit) => (
            <li key={benefit}>
              <span className="programs-check">✓</span>
              <span>{benefit}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}