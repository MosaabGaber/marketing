import type { CSSProperties } from "react";

const delay = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

function GrowthFlask() {
  return (
    <svg viewBox="0 0 520 520" className="mx-auto w-full max-w-[22rem] md:max-w-none" aria-hidden="true">
      <defs>
        <clipPath id="flask">
          <path d="M214 120v130L112 432a28 28 0 0 0 24 42h248a28 28 0 0 0 24-42L306 250V120z" />
        </clipPath>
      </defs>
      <g stroke="#1b3263" strokeWidth="1.5">
        {[80, 160, 240, 320, 400, 480].map((n) => (
          <path key={n} d={`M20 ${n}H500M${n} 20V500`} />
        ))}
      </g>
      <g clipPath="url(#flask)">
        <rect x="90" y="110" width="340" height="380" fill="#12264f" />
        <path
          className="wave"
          d="M60 350q30-18 60 0t60 0 60 0 60 0 60 0 60 0 60 0 60 0V500H60z"
          fill="#ff7a1a"
        />
        <circle className="bubble" cx="200" cy="400" r="9" fill="#ffd0a8" />
        <circle className="bubble" style={delay(1.2)} cx="262" cy="420" r="13" fill="#ffd0a8" />
        <circle className="bubble" style={delay(2.3)} cx="318" cy="405" r="7" fill="#ffd0a8" />
      </g>
      <path
        d="M196 112h128M214 114v136L112 432a28 28 0 0 0 24 42h248a28 28 0 0 0 24-42L306 250V114"
        fill="none"
        stroke="#fff"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M150 432h42M172 394h30M194 356h22" stroke="#071229" strokeWidth="5" strokeLinecap="round" />
      <path
        className="curve"
        pathLength={1}
        d="M40 392C120 380 176 330 236 284S350 214 468 56"
        fill="none"
        stroke="#ffb67f"
        strokeWidth="8"
        strokeLinecap="round"
      />
      {[
        [40, 392, 0.4],
        [236, 284, 1],
        [468, 56, 1.8],
      ].map(([x, y, d]) => (
        <circle key={x} className="pop" style={delay(d)} cx={x} cy={y} r="13" fill="#071229" stroke="#ffb67f" strokeWidth="7" />
      ))}
    </svg>
  );
}

export function Hero() {
  return (
    <section id="top" className="overflow-hidden bg-navy-deep pt-16 text-white">
      <div className="wrap grid items-center gap-10 py-14 md:min-h-[min(44rem,calc(100svh-4rem))] md:grid-cols-[1.15fr_1fr] md:py-16">
        <div>
          <h1 className="rise text-[clamp(2.4rem,7vw,4.6rem)] font-bold leading-[1.3]">
            بنجرّب، بنقيس،
            <br />
            <span className="text-orange">وبنكبّر شغلك.</span>
          </h1>
          <p className="rise mt-6 max-w-[34rem] text-lg text-mist" style={delay(0.12)}>
            إحنا Growth Lab، وكالة تسويق مصرية. بنختبر الفكرة على نطاق صغير، نشوف أرقامها،
            وبعدين نحط ميزانيتك في اللي بيجيب عملاء فعلاً.
          </p>
          <div className="rise mt-9 flex flex-col gap-3 sm:flex-row" style={delay(0.24)}>
            <a href="#booking" className="btn btn-primary">
              احجز استشارة مجانية
            </a>
            <a href="#work" className="btn btn-ghost">
              شوف شغلنا
            </a>
          </div>
        </div>
        <GrowthFlask />
      </div>
    </section>
  );
}
