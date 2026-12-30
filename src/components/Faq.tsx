import { faqs } from "@/content/site";

export function Faq() {
  return (
    <section id="faq" className="bg-paper py-20 md:py-28">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.9fr]">
        <h2 className="section-title">أسئلة شائعة</h2>
        <div className="border-b border-line">
          {faqs.map((f, i) => (
            <details key={f.q} open={i === 0} className="group border-t border-line">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-5 [&::-webkit-details-marker]:hidden">
                <h3 className="text-xl font-semibold">{f.q}</h3>
                <svg
                  viewBox="0 0 24 24"
                  className="size-6 shrink-0 text-muted transition-transform group-open:rotate-180"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </summary>
              <p className="max-w-[42rem] pb-6 text-lg text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
