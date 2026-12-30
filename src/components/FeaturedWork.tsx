import Image from "next/image";
import { featuredWork as work } from "@/content/site";
import { Reveal } from "./Reveal";

export function FeaturedWork() {
  return (
    <section aria-label={work.title} className="bg-navy-deep py-16 text-white md:py-24">
      <Reveal className="wrap grid items-center gap-10 md:grid-cols-2 md:gap-16">
        <Image
          src={work.image}
          width={work.width}
          height={work.height}
          alt={work.alt}
          sizes="(width < 768px) 90vw, 26rem"
          className="mx-auto h-auto w-full max-w-[26rem] rounded-2xl"
        />
        <div className="md:order-first">
          <h3 className="text-3xl font-bold leading-snug md:text-5xl md:leading-snug">{work.title}</h3>
          <p className="mt-4 max-w-[32rem] text-lg text-mist">{work.text}</p>
          <a href="#booking" className="btn btn-primary mt-8">
            {work.cta}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
