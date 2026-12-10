import { Icon } from "@/components/ui/icon";
import { buttonVariants } from "@/components/ui/button";
import type { ContactLink } from "@/lib/contact";
import { cn } from "@/lib/utils";

const CALL: Record<string, string> = { fa: "تماس با فروش", en: "Call sales", ar: "اتصل بالمبيعات" };

/**
 * نوار ثابت پایین صفحه در موبایل: تماس تلفنی (موبایل فروش، وگرنه تلفن ثابت) و پیام‌رسان.
 * تا وقتی هیچ‌کدام در «اطلاعات تماس» وارد نشده باشد، نمایش داده نمی‌شود.
 */
export function MobileContactBar({ locale, links }: { locale: string; links: ContactLink[] }) {
  const call = links.find((l) => l.kind === "sales") ?? links.find((l) => l.kind === "phone");
  const msg = links.find((l) => l.kind === "messenger");
  if (!call && !msg) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3 shadow-[0_-8px_24px_rgb(13_21_48/0.08)] backdrop-blur-xl lg:hidden">
      <div className={cn("mx-auto grid max-w-md gap-2", call && msg ? "grid-cols-2" : "grid-cols-1")}>
        {call && (
          <a href={call.href} className={cn(buttonVariants({ size: "md" }), "w-full")}>
            <Icon name="phone" className="size-[18px]" />{CALL[locale] ?? CALL.fa}
          </a>
        )}
        {msg && (
          <a href={msg.href} target="_blank" rel="noopener" className={cn(buttonVariants({ variant: "outline", size: "md" }), "w-full")}>
            <Icon name="message" className="size-[18px]" />{msg.label}
          </a>
        )}
      </div>
    </div>
  );
}
