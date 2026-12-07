import Image from "next/image";
import { teachers } from "@/content/about";

export function TeachersSection() {
  return (
    <section className="teachers-section" aria-labelledby="teachers-heading">
      <div className="teachers-container">
        <div className="teachers-heading">
          <h2 id="teachers-heading" className="teachers-title teachers-show">
            Meet the Teachers
          </h2>
          <p
            className="teachers-subtitle teachers-show"
            style={{ transitionDelay: "0.1s" }}
          >
            Our faculty comprises certified educators passionate about nurturing young minds.
          </p>
        </div>

        <div className="teachers-grid">
          {teachers.map((teacher) => (
            <div
              key={teacher.id}
              className="teachers-card teachers-show"
              style={{ transitionDelay: teacher.delay }}
            >
              <div className="teachers-imageWrapper">
                <Image
                  src={teacher.image}
                  alt={teacher.name}
                  fill
                  className="teachers-image"
                  sizes="(max-width: 480px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 270px"
                />
              </div>
              <div className="teachers-info">
                <div className="teachers-pattern" aria-hidden>
                  <Image src="/svg/hero-pattern.svg" alt="" fill className="object-cover" />
                </div>
                <div className="teachers-content">
                  <h3 className="teachers-name">{teacher.name}</h3>
                  <span className="teachers-role">{teacher.role}</span>
                  <p className="teachers-description">{teacher.bio}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}