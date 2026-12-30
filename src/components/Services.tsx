import type { ReactNode } from "react";
import { services, type ServiceIcon } from "@/content/site";
import { Reveal } from "./Reveal";

const icons: Record<ServiceIcon, ReactNode> = {
  social: <path d="M4 5h16v11H11l-5 4v-4H4zM8 9.5h8M8 12.5h5" />,
  ads: <path d="M4 10v4h4l8 5V5l-8 5zM19 9.5a4 4 0 0 1 0 5M8 14l1.5 6" />,
  photo: (
    <>
      <path d="M3 8h4l2-3h6l2 3h4v11H3z" />
      <circle cx="12" cy="13" r="3.5" />
    </>
  ),
  web: <path d="M3 5h18v14H3zM3 9h18M6 7h.01M9 7h.01M7 13h5M7 16h3M15 12.5h3v4h-3z" />,
};

export function Services() {
  return (
    <section id="services" className="py-20 md:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.9fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="section-title">خدماتنا</h2>
          <p className="mt-4 max-w-[28rem] text-lg text-muted">
            خد خدمة واحدة أو سيب علينا الحكاية كلها. في الحالتين فيه فريق واحد فاهم هدفك.
          </p>
        </div>
        <ul>
          {services.map((s) => (
            <li key={s.title} className="border-t border-line last:border-b">
              <Reveal className="flex gap-5 py-8 md:gap-8">
                <svg
                  viewBox="0 0 24 24"
                  className="mt-1 size-10 shrink-0 text-orange md:size-12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {icons[s.icon]}
                </svg>
                <div>
                  <h3 className="text-2xl font-semibold">{s.title}</h3>
                  <p className="mt-2 max-w-[36rem] text-muted">{s.text}</p>
                  <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-1 font-medium">
                    {s.items.map((i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="size-1.5 rounded-full bg-orange" />
                        {i}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
