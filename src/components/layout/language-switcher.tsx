"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { locales, type Locale } from "@/i18n/routing";
import { Check, ChevronDown, Globe } from "lucide-react";
import { useTransition } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

const languageMeta: Record<
  Locale,
  { code: string; name: string; native: string }
> = {
  en: { code: "EN", name: "English", native: "English" },
  ur: { code: "UR", name: "Urdu", native: "اردو" },
  ar: { code: "AR", name: "Arabic", native: "العربية" },
  es: { code: "ES", name: "Spanish", native: "Español" },
  fr: { code: "FR", name: "French", native: "Français" },
};

export function LanguageSwitcher() {
  const t = useTranslations("language");
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const current = languageMeta[locale];

  function changeLocale(next: Locale) {
    if (next === locale) return;
    startTransition(() => {
      router.replace(pathname, { locale: next });
    });
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          disabled={isPending}
          aria-label={t("select")}
          className="h-9 gap-2 rounded-full border-border/80 bg-background/70 px-3 font-semibold backdrop-blur-sm"
        >
          <Globe className="h-4 w-4 text-primary" />
          <span className="text-xs tracking-wide">{current.code}</span>
          <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52">
        <DropdownMenuLabel>{t("select")}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {locales.map((l) => {
          const meta = languageMeta[l];
          const active = l === locale;
          return (
            <DropdownMenuItem
              key={l}
              onClick={() => changeLocale(l)}
              className={cn(
                "justify-between",
                active && "bg-primary/10 text-primary focus:bg-primary/15 focus:text-primary"
              )}
            >
              <span className="flex flex-col">
                <span className="text-sm font-semibold">{meta.native}</span>
                <span className="text-[11px] text-muted-foreground">
                  {meta.name} · {meta.code}
                </span>
              </span>
              {active && <Check className="h-4 w-4 text-primary" />}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
