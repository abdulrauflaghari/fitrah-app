import Image from "next/image";
import { achievements } from "@/content/home";

export function AchievementsSection() {
  return (
    <section className="w-full bg-cream pt-24" aria-labelledby="stats-heading">
      <h2 id="stats-heading" className="sr-only">
        Our Achievements
      </h2>
      <div className="mx-auto max-w-[1280px] px-6 lg:px-[120px]">
        <div className="stats-statsGrid">
          {achievements.map((item, index) => (
            <div
              key={item.label}
              className="stats-card stats-fadeUp stats-show stats-cardBase"
              style={{ transitionDelay: `${index * 0.08}s` }}
            >
              <div className="stats-pattern">
                <Image src="/svg/hero-pattern.svg" alt="" fill className="object-cover" />
              </div>
              <div className="stats-innerBorder" />
              <div className="stats-content">
                <div className="stats-iconWrapper">
                  <Image src={item.icon} alt={item.label.replace("\n", " ")} width={56} height={56} />
                </div>
                <div className="stats-numberWrapper">
                  <span className="stats-number">{item.value}</span>
                </div>
                <p className="stats-label">{item.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}