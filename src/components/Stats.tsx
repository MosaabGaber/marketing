import { isDemo, stats } from "@/content/site";
import { Counter } from "./Counter";
import { DemoTag } from "./DemoTag";

export function Stats() {
  return (
    <section id="stats" data-nosnippet={isDemo.stats || undefined} className="bg-paper py-20 md:py-24">
      <div className="wrap">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <h2 className="section-title">أرقامنا</h2>
          {isDemo.stats && <DemoTag />}
        </div>
        <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse justify-end border-t-2 border-navy pt-4">
              <dt className="text-muted">{s.label}</dt>
              <dd className="text-[clamp(2.75rem,8vw,4.75rem)] font-bold leading-tight tabular-nums">
                <bdi dir="ltr">
                  {s.prefix}
                  <Counter value={s.value} />
                  {s.suffix}
                </bdi>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
