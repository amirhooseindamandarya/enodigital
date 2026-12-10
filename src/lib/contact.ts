/**
 * راه‌های تماس از گروه سراسری «اطلاعات تماس».
 * هر مقداری که خالی باشد، در هیچ جای سایت (هدر، فوتر، صفحهٔ تماس، نوار پایین موبایل) نمایش داده نمی‌شود.
 */
import type { IconName } from "@/components/ui/icon";

export type ContactInfo = {
  phone?: string; sales_mobile?: string; messenger?: string; messenger_id?: string;
  email?: string; address?: string; hours?: string;
  socials: { name: string; url: string }[]; form_link_label: string;
};

export type ContactLink = { kind: "phone" | "sales" | "messenger" | "email"; label: string; value: string; href: string; icon: IconName; external?: boolean };

const LABELS: Record<string, Record<string, string>> = {
  phone: { fa: "تلفن", en: "Phone", ar: "الهاتف" },
  sales: { fa: "موبایل فروش", en: "Sales", ar: "المبيعات" },
  whatsapp: { fa: "واتساپ", en: "WhatsApp", ar: "واتساب" },
  bale: { fa: "بله", en: "Bale", ar: "بله" },
  email: { fa: "ایمیل", en: "Email", ar: "البريد الإلكتروني" },
};
const lb = (k: string, locale: string) => LABELS[k]?.[locale] ?? LABELS[k]?.fa ?? k;

/** ارقام فارسی/عربی → لاتین و حذف هر چیزی جز رقم و + */
export const telHref = (v: string) => `tel:${v.replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d))).replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).replace(/[^\d+]/g, "")}`;

function messengerHref(kind: string, id: string) {
  const digits = telHref(id).slice(4).replace(/^\+/, "");
  if (kind === "whatsapp") return `https://wa.me/${digits}`;
  if (kind === "bale") return `https://ble.ir/${id.replace(/^@/, "")}`;
  return "";
}

export function contactLinks(ci: ContactInfo, locale: string): ContactLink[] {
  const out: ContactLink[] = [];
  if (ci.phone) out.push({ kind: "phone", label: lb("phone", locale), value: ci.phone, href: telHref(ci.phone), icon: "phone" });
  if (ci.sales_mobile) out.push({ kind: "sales", label: lb("sales", locale), value: ci.sales_mobile, href: telHref(ci.sales_mobile), icon: "mobile" });
  if (ci.messenger && ci.messenger_id) {
    const href = messengerHref(ci.messenger, ci.messenger_id);
    if (href) out.push({ kind: "messenger", label: lb(ci.messenger, locale), value: ci.messenger_id, href, icon: "message", external: true });
  }
  if (ci.email) out.push({ kind: "email", label: lb("email", locale), value: ci.email, href: `mailto:${ci.email}`, icon: "mail" });
  return out;
}
