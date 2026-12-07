import Image from "next/image";
import { testimonials } from "@/content/home";

export function TestimonialSection() {
  return (
    <section
      className="w-full bg-cream pt-24 pb-16 md:pb-24"
      aria-labelledby="testimonials-heading"
    >
      <div className="mx-auto flex max-w-[1192px] flex-col items-center gap-12 px-6 md:px-12 lg:px-[120px]">
        <div className="flex flex-col items-center gap-3 text-center">
          <h2
            id="testimonials-heading"
            className="testimonial-fadeUp testimonial-show max-w-[280px] text-[32px] leading-[120%] font-bold text-neutral-500 sm:max-w-none sm:text-[40px] lg:text-[48px]"
          >
            Loved by Muslim families
          </h2>
        </div>

        <div className="testimonial-grid w-full">
          {testimonials.map((item) => (
            <article
              key={item.name}
              className="testimonial-card testimonial-show"
              style={{ transitionDelay: item.delay }}
            >
              <Image
                src="/svg/hero-pattern.svg"
                alt=""
                fill
                className="testimonial-pattern"
                aria-hidden
              />
              <div className="testimonial-innerBorder" />
              <div className="testimonial-content">
                <div className="testimonial-top">
                  <div className="testimonial-avatarWrapper">
                    <Image
                      src={item.avatar}
                      alt={item.name}
                      fill
                      className="testimonial-avatar"
                      sizes="48px"
                    />
                  </div>
                  <div className="testimonial-author">
                    <span className="testimonial-name">{item.name}</span>
                    <span className="testimonial-role">{item.role}</span>
                  </div>
                </div>
                <p className="testimonial-quote">&ldquo;{item.quote}&rdquo;</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}