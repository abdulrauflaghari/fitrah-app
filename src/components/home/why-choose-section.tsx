import Image from "next/image";
import { whyChoose } from "@/content/home";

function Feature({
  title,
  description,
  side,
  delay,
}: (typeof whyChoose)[0]) {
  return (
    <div
      className={`why-featureItem ${side === "left" ? "why-fadeLeft" : "why-fadeRight"} why-show`}
      style={{ transitionDelay: delay }}
    >
      <div className="why-iconWrapper">
        <Image src="/icons/iqra-icon.svg" alt="" width={80} height={79} />
      </div>
      <h3 className="why-featureTitle">{title}</h3>
      <p className="why-featureDesc">{description}</p>
    </div>
  );
}

export function WhyChooseSection() {
  return (
    <section className="w-full bg-cream py-24" aria-labelledby="why-choose-heading">
      <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-12 px-6 md:px-12 lg:px-[120px]">
        <div className="flex flex-col items-center gap-3 text-center">
          <h2
            id="why-choose-heading"
            className="text-[48px] leading-[120%] font-bold text-neutral-500"
          >
            Why Families Choose Fitrah
          </h2>
          <p className="max-w-[800px] text-[18px] leading-[150%] font-bold text-[rgba(70,81,80,1)]">
            Fitrah Academy offers a high-standard Islamic education system, blending
            linguistic mastery with advanced technology to ensure a professional and
            seamless learning journey for all ages.
          </p>
        </div>

        <div className="why-desktopGrid hidden w-full lg:grid">
          <Feature {...whyChoose[0]} />
          <div className="why-centerImageGrid why-scaleIn why-show" style={{ gridRow: "span 2", gridColumn: 2 }}>
            <Image src="/images/iqra.svg" alt="Iqra" fill className="object-contain" />
          </div>
          <Feature {...whyChoose[1]} />
          <Feature {...whyChoose[2]} />
          <Feature {...whyChoose[3]} />
        </div>

        <div className="grid w-full gap-8 lg:hidden">
          {whyChoose.map((item) => (
            <Feature key={item.title} {...item} />
          ))}
          <div className="relative mx-auto h-[280px] w-full max-w-[320px]">
            <Image src="/images/iqra.svg" alt="Iqra" fill className="object-contain" />
          </div>
        </div>
      </div>
    </section>
  );
}