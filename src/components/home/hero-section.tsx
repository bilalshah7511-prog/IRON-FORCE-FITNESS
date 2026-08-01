"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { ArrowDown, Play } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { SafeImage } from "@/components/ui/safe-image";

export function HeroSection() {
  const t = useTranslations("hero");

  return (
    <section className="relative min-h-[100svh] overflow-hidden">
      <SafeImage
        src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1920&q=80"
        alt="Iron Force gym floor"
        fill
        priority
        sizes="100vw"
      />
      <div className="gradient-hero absolute inset-0" />

      <div className="container-page relative z-10 flex min-h-[100svh] flex-col justify-center pb-24 pt-28">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-accent"
        >
          IRON FORCE FITNESS
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="max-w-4xl font-display text-5xl leading-[0.95] text-white sm:text-6xl md:text-7xl lg:text-8xl"
        >
          {t("title")}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.25 }}
          className="mt-6 max-w-xl text-base text-zinc-200 md:text-lg"
        >
          {t("subtitle")}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.4 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <Button size="xl" asChild>
            <Link href="/membership">{t("join")}</Link>
          </Button>
          <Button
            size="xl"
            variant="outline"
            className="border-white/40 bg-white/5 text-white hover:bg-white hover:text-black"
            asChild
          >
            <Link href="/videos">
              <Play className="h-4 w-4" />
              {t("trial")}
            </Link>
          </Button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-white/70"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">{t("scroll")}</span>
        <ArrowDown className="h-4 w-4 animate-bounce" />
      </motion.div>
    </section>
  );
}
