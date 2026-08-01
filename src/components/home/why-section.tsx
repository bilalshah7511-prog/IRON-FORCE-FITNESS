"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Dumbbell, Users, Trophy, Target } from "lucide-react";

const items = [
  { key: "equipment", icon: Dumbbell },
  { key: "coaches", icon: Users },
  { key: "community", icon: Trophy },
  { key: "results", icon: Target },
] as const;

export function WhySection() {
  const t = useTranslations("why");

  return (
    <section className="section-pad">
      <div className="container-page">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="font-display text-4xl md:text-5xl">{t("title")}</h2>
          <p className="mt-4 text-muted-foreground">{t("subtitle")}</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <motion.div
              key={item.key}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group border border-border bg-card p-6 transition hover:border-primary"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-white">
                <item.icon className="h-6 w-6" />
              </div>
              <h3 className="font-display text-lg tracking-wide">
                {t(`items.${item.key}.title`)}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {t(`items.${item.key}.desc`)}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
