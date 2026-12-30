"use client";

import { useState } from "react";
import { hasWhatsApp, whatsappUrl } from "@/lib/whatsapp";

const style =
  "grid size-14 cursor-pointer place-items-center rounded-full bg-[#25d366] text-navy-deep shadow-lg transition-transform hover:scale-105";

function Icon() {
  return (
    <svg viewBox="0 0 24 24" className="size-8" aria-hidden="true">
      <path
        d="M3.5 20.5l1.3-4.6A8.7 8.7 0 1 1 8.2 19.2z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="M8.9 7.3c-.9.5-1.4 1.5-1 2.8.8 2.7 3 4.9 5.8 5.7 1.3.4 2.4-.2 2.8-1.2.2-.5 0-.8-.4-1l-1.5-.8c-.4-.2-.7-.1-1 .2l-.6.7c-1.3-.6-2.3-1.6-2.9-2.9l.7-.7c.3-.3.3-.6.2-1l-.8-1.5c-.3-.4-.8-.5-1.3-.3z"
        fill="currentColor"
      />
    </svg>
  );
}

export function WhatsAppButton() {
  const [notice, setNotice] = useState(false);

  return (
    <div className="fixed bottom-5 left-5 z-30 flex flex-col items-start gap-3">
      <p
        role="status"
        className="max-w-60 rounded-xl bg-white p-4 text-sm text-navy shadow-lg empty:hidden"
      >
        {notice ? "رقم الواتساب لسه ما اتضافش للموقع." : null}
      </p>
      {hasWhatsApp ? (
        <a
          href={whatsappUrl("أهلاً Growth Lab، عايز أعرف أكتر عن خدماتكم.")}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="كلمنا على واتساب"
          className={style}
        >
          <Icon />
        </a>
      ) : (
        <button type="button" onClick={() => setNotice(!notice)} aria-label="كلمنا على واتساب" className={style}>
          <Icon />
        </button>
      )}
    </div>
  );
}
