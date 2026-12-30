"use client";

import { useRef, useState } from "react";
import { isDemo, projects } from "@/content/site";
import { DemoTag } from "./DemoTag";
import { Scene } from "./Scene";
import styles from "./WorkSlider.module.css";

const count = projects.length;

export function WorkSlider() {
  const [active, setActive] = useState(0);
  const dragStart = useRef<number | null>(null);
  const move = (by: number) => setActive((a) => (a + by + count) % count);

  return (
    <section id="work" data-nosnippet={isDemo.work || undefined} className="bg-navy-deep text-white">
      <div className="wrap flex flex-wrap items-center gap-x-5 gap-y-2 pt-16 pb-8">
        <h2 className="section-title">شغلنا</h2>
        {isDemo.work && <DemoTag dark />}
      </div>
      <div
        className={styles.slider}
        role="group"
        aria-roledescription="سلايدر"
        aria-label="مشاريعنا"
        onKeyDown={(e) => {
          // الصفحة RTL، فالتالي على الشمال
          if (e.key === "ArrowLeft") move(1);
          if (e.key === "ArrowRight") move(-1);
        }}
        onPointerDown={(e) => {
          dragStart.current = e.clientX;
        }}
        onPointerUp={(e) => {
          if (dragStart.current === null) return;
          const dx = e.clientX - dragStart.current;
          dragStart.current = null;
          if (Math.abs(dx) > 45) move(dx > 0 ? 1 : -1);
        }}
        onPointerCancel={() => {
          dragStart.current = null;
        }}
      >
        <ul>
          {projects.map((p, i) => {
            // 0 = الخلفية السابقة، 1 = المشروع المعروض، 2+ = الكروت الجاية
            const pos = (i - active + 1 + count) % count;
            const isActive = pos === 1;
            const isCard = pos > 1 && pos < count - 1;
            return (
              <li key={p.title} className={styles.item} data-pos={pos === count - 1 ? "last" : pos} aria-hidden={!isActive && !isCard}>
                <Scene name={p.scene} className={styles.scene} />
                {isActive && (
                  <div className={styles.content}>
                    <p className="font-medium text-[#ffc99f]">{p.field}</p>
                    <h3 className="mt-1 text-3xl font-bold leading-snug md:text-5xl md:leading-snug">{p.title}</h3>
                    <p className="mt-3 mb-6 md:text-lg">{p.text}</p>
                    <a href="#booking" className="btn btn-primary">
                      عايز زيه
                    </a>
                  </div>
                )}
                {isCard && (
                  <button type="button" className={styles.card} onClick={() => move(pos - 1)} aria-label={`اعرض مشروع: ${p.title}`}>
                    <span>{p.title}</span>
                  </button>
                )}
              </li>
            );
          })}
        </ul>
        <div className={styles.nav}>
          <button type="button" onClick={() => move(-1)} aria-label="المشروع السابق">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
          <button type="button" onClick={() => move(1)} aria-label="المشروع التالي">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M19 12H5M11 6l-6 6 6 6" />
            </svg>
          </button>
        </div>
        <p className="sr-only" aria-live="polite">
          {`مشروع ${active + 1} من ${count}: ${projects[active].title}`}
        </p>
      </div>
    </section>
  );
}
