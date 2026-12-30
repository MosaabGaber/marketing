import { site } from "@/content/site";

export const hasWhatsApp = /^\d{10,15}$/.test(site.whatsapp);

export function whatsappUrl(message: string, number = site.whatsapp) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

/** بيحوّل الأرقام العربي وكود مصر لصيغة 01xxxxxxxxx، أو null لو الرقم غلط. */
export function normalizeEgyptianMobile(input: string): string | null {
  const digits = input
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[\s()+-]/g, "")
    .replace(/^(00)?20(?=1)/, "0");
  return /^01[0125]\d{8}$/.test(digits) ? digits : null;
}

export function bookingMessage(b: {
  name: string;
  phone: string;
  service: string;
  details: string;
}) {
  return [
    "أهلاً Growth Lab، عايز أحجز استشارة مجانية.",
    `الاسم: ${b.name}`,
    `الموبايل: ${b.phone}`,
    `الخدمة: ${b.service}`,
    b.details && `التفاصيل: ${b.details}`,
  ]
    .filter(Boolean)
    .join("\n");
}
