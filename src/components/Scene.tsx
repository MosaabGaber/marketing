import type { ReactNode } from "react";
import type { SceneName } from "@/content/site";

// رسومات محلية بدل الصور. الموضوع في النص عشان يبان في الكارت وفي العرض الكامل.
const scenes: Record<SceneName, { bg: string; art: ReactNode }> = {
  burger: {
    bg: "#c9501a",
    art: (
      <>
        <circle cx="600" cy="400" r="330" fill="#e2682a" />
        <path d="M410 370c0-120 85-180 190-180s190 60 190 180z" fill="#ffc27a" />
        <path d="M500 270l22-12M580 235l24 4M670 268l20 14M560 310l22-8M650 318l22 6" stroke="#fff1dc" strokeWidth="11" strokeLinecap="round" />
        <path d="M395 392h410q-20 46-60 22-34-22-68 8-38 30-77 0-38-30-77-2-36 26-68-4-40 26-60-24z" fill="#7fb069" />
        <rect x="408" y="432" width="384" height="62" rx="30" fill="#5b2a17" />
        <path d="M420 494h360l-70 44-50-40z" fill="#ffd257" />
        <path d="M412 520h376v22a56 56 0 0 1-56 56H468a56 56 0 0 1-56-56z" fill="#ffc27a" />
      </>
    ),
  },
  fashion: {
    bg: "#27407a",
    art: (
      <>
        <rect x="380" y="90" width="440" height="620" rx="220" fill="#34549b" />
        <path d="M600 210v-22a26 26 0 1 0-26-26M600 210L450 290h300z" fill="none" stroke="#e8edf8" strokeWidth="11" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M520 268l-110 62 44 104 50-24v220h192V410l50 24 44-104-110-62q-80 66-160 0z" fill="#ff7a1a" />
        <path d="M504 480h192v44H504z" fill="#fff" />
      </>
    ),
  },
  towers: {
    bg: "#123a5c",
    art: (
      <>
        <circle cx="690" cy="230" r="105" fill="#ffb067" />
        <path d="M380 340h130v360H380z" fill="#27608f" />
        <path d="M530 180l150-60v580H530z" fill="#e8edf8" />
        <path d="M700 380h130v320H700z" fill="#3b7bb0" />
        <path d="M562 230h86M562 290h86M562 350h86M562 410h86M562 470h86M562 530h86M562 590h86" stroke="#123a5c" strokeWidth="20" />
        <path d="M410 390h70M410 440h70M410 490h70M410 540h70M410 590h70M730 430h70M730 480h70M730 530h70M730 580h70" stroke="#ffb067" strokeWidth="14" />
        <path d="M0 696h1200v104H0z" fill="#0b2740" />
      </>
    ),
  },
  clinic: {
    bg: "#1d7480",
    art: (
      <>
        <circle cx="600" cy="400" r="310" fill="#2b8f9c" />
        <path d="M600 262c-60-44-172-36-172 82 0 92 42 120 54 206 8 58 26 84 50 84 36 0 28-144 68-144s32 144 68 144c24 0 42-26 50-84 12-86 54-114 54-206 0-118-112-126-172-82z" fill="#fff" />
        <path d="M478 350c2-38 24-56 56-54" fill="none" stroke="#a9dfe5" strokeWidth="18" strokeLinecap="round" />
        <path d="M800 170v80M760 210h80M390 560v50M365 585h50" stroke="#ffb067" strokeWidth="16" strokeLinecap="round" />
      </>
    ),
  },
  coffee: {
    bg: "#4a2a20",
    art: (
      <>
        <circle cx="600" cy="420" r="310" fill="#613a2c" />
        <ellipse cx="590" cy="636" rx="250" ry="34" fill="#e8d9c8" />
        <path d="M430 350h320v120a150 150 0 0 1-150 150h-20a150 150 0 0 1-150-150z" fill="#fff6ea" />
        <path d="M750 390h30a58 58 0 0 1 0 116h-34" fill="none" stroke="#fff6ea" strokeWidth="26" />
        <ellipse cx="590" cy="352" rx="160" ry="30" fill="#ff7a1a" />
        <path d="M530 290q-30-36 0-72t0-72M600 290q-30-36 0-72t0-72M670 290q-30-36 0-72t0-72" fill="none" stroke="#d9b79c" strokeWidth="13" strokeLinecap="round" />
      </>
    ),
  },
  gym: {
    bg: "#33363f",
    art: (
      <>
        <path d="M280 640L700 120h220L500 640z" fill="#ff7a1a" />
        <g transform="rotate(-18 600 400)">
          <rect x="400" y="378" width="400" height="44" rx="12" fill="#dfe4ee" />
          <rect x="430" y="270" width="54" height="260" rx="18" fill="#12151c" />
          <rect x="716" y="270" width="54" height="260" rx="18" fill="#12151c" />
          <rect x="378" y="310" width="46" height="180" rx="16" fill="#5d6373" />
          <rect x="776" y="310" width="46" height="180" rx="16" fill="#5d6373" />
        </g>
      </>
    ),
  },
};

export function Scene({ name, className }: { name: SceneName; className?: string }) {
  const { bg, art } = scenes[name];
  return (
    <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" className={className} style={{ background: bg }} aria-hidden="true">
      {art}
    </svg>
  );
}
