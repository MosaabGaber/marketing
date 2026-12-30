import { isDemo, testimonials } from "@/content/site";
import { DemoTag } from "./DemoTag";
import { Reveal } from "./Reveal";

export function Testimonials() {
  return (
    <section id="testimonials" data-nosnippet={isDemo.testimonials || undefined} className="py-20 md:py-28">
      <div className="wrap">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <h2 className="section-title">آراء العملاء</h2>
          {isDemo.testimonials && <DemoTag />}
        </div>
        <Reveal className="mt-10 grid gap-5 md:grid-cols-[1.4fr_1fr] md:grid-rows-2">
          {testimonials.map((t, i) => (
            <figure
              key={t.role}
              className={`flex flex-col justify-between gap-6 rounded-2xl p-7 md:p-9 ${
                i === 0 ? "bg-navy text-white md:row-span-2" : "bg-paper"
              }`}
            >
              <blockquote className={i === 0 ? "text-2xl font-medium leading-relaxed md:text-3xl md:leading-relaxed" : "text-lg"}>
                {t.quote}
              </blockquote>
              <figcaption>
                <span className="block font-semibold">{t.name}</span>
                <span className={i === 0 ? "text-mist" : "text-muted"}>{t.role}</span>
              </figcaption>
            </figure>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
