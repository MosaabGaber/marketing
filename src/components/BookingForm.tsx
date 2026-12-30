"use client";

import { useState, type FormEvent } from "react";
import { services } from "@/content/site";
import { bookingMessage, hasWhatsApp, normalizeEgyptianMobile, whatsappUrl } from "@/lib/whatsapp";

type Errors = Partial<Record<"name" | "phone" | "service", string>>;
type Status = { kind: "idle" } | { kind: "noNumber" } | { kind: "ready"; url: string };

export function BookingForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const name = get("name");
    const phone = normalizeEgyptianMobile(get("phone"));
    const service = get("service");

    const next: Errors = {};
    if (name.length < 2) next.name = "اكتب اسمك عشان نعرف نكلمك.";
    if (!phone) next.phone = "اكتب رقم موبايل مصري من 11 رقم، زي 01012345678.";
    if (!service) next.service = "اختار الخدمة اللي محتاجها.";
    setErrors(next);
    setStatus({ kind: "idle" });

    const firstError = Object.keys(next)[0];
    if (firstError || !phone) {
      form.querySelector<HTMLElement>(`[name="${firstError}"]`)?.focus();
      return;
    }
    if (!hasWhatsApp) {
      setStatus({ kind: "noNumber" });
      return;
    }
    const url = whatsappUrl(bookingMessage({ name, phone, service, details: get("details") }));
    window.open(url, "_blank", "noopener,noreferrer");
    setStatus({ kind: "ready", url });
  }

  const describe = (k: keyof Errors) => ({
    "aria-invalid": Boolean(errors[k]),
    "aria-describedby": errors[k] ? `${k}-error` : undefined,
  });
  const error = (k: keyof Errors) =>
    errors[k] && (
      <p id={`${k}-error`} className="mt-1 text-sm text-[#b42318]">
        {errors[k]}
      </p>
    );

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 rounded-2xl bg-white p-6 text-navy md:p-9">
      <div>
        <label htmlFor="name" className="mb-1.5 block font-medium">الاسم</label>
        <input id="name" name="name" autoComplete="name" required maxLength={80} className="field" {...describe("name")} />
        {error("name")}
      </div>
      <div>
        <label htmlFor="phone" className="mb-1.5 block font-medium">رقم الموبايل</label>
        <input id="phone" name="phone" type="tel" dir="ltr" autoComplete="tel" required maxLength={20} placeholder="01xxxxxxxxx" className="field text-right" {...describe("phone")} />
        {error("phone")}
      </div>
      <div>
        <label htmlFor="service" className="mb-1.5 block font-medium">محتاج إيه؟</label>
        <select id="service" name="service" defaultValue="" required className="field" {...describe("service")}>
          <option value="" disabled>اختار الخدمة</option>
          {services.map((s) => (
            <option key={s.title}>{s.title}</option>
          ))}
          <option>لسه مش عارف، عايز رأيكم</option>
        </select>
        {error("service")}
      </div>
      <div>
        <label htmlFor="details" className="mb-1.5 block font-medium">
          احكيلنا عن البيزنس <span className="font-normal text-muted">(اختياري)</span>
        </label>
        <textarea id="details" name="details" rows={3} maxLength={600} className="field resize-y" />
      </div>
      <button type="submit" className="btn btn-primary text-lg">ابعت الطلب على واتساب</button>
      <div role="status" className="empty:hidden">
        {status.kind === "noNumber" && (
          <p className="rounded-xl bg-paper p-4">بياناتك مظبوطة، بس رقم واتساب الوكالة لسه ما اتضافش للموقع.</p>
        )}
        {status.kind === "ready" && (
          <p className="rounded-xl bg-paper p-4">
            الرسالة جاهزة على واتساب، دوس إرسال هناك عشان توصلنا. ما فتحش؟{" "}
            <a href={status.url} target="_blank" rel="noopener noreferrer" className="font-semibold underline">
              افتح واتساب من هنا
            </a>
          </p>
        )}
      </div>
    </form>
  );
}
