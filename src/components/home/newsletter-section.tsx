"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function NewsletterSection() {
  const t = useTranslations("newsletter");
  const [email, setEmail] = useState("");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    toast.success(t("success"));
    setEmail("");
  }

  return (
    <section className="section-pad">
      <div className="container-page">
        <div className="relative overflow-hidden border border-border bg-brand-black px-6 py-14 text-white md:px-12">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(229,9,20,0.35),transparent_45%)]" />
          <div className="relative mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl md:text-5xl">{t("title")}</h2>
            <p className="mt-4 text-zinc-400">{t("subtitle")}</p>
            <form
              onSubmit={onSubmit}
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <Input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t("placeholder")}
                className="h-12 border-white/20 bg-white/5 text-white placeholder:text-zinc-500"
              />
              <Button type="submit" size="lg" className="h-12 shrink-0">
                {t("cta")}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
