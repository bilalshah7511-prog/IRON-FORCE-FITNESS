"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

const stats = [
  { key: "years", value: "15+" },
  { key: "members", value: "8K+" },
  { key: "trainers", value: "40+" },
  { key: "programs", value: "60+" },
] as const;

export function AboutSection() {
  const t = useTranslations("about");

  return (
    <section className="section-pad bg-surface" id="about">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-primary">
            Iron Force
          </p>
          <h2 className="font-display text-4xl md:text-5xl">{t("title")}</h2>
          <p className="mt-4 text-muted-foreground">{t("subtitle")}</p>
          <p className="mt-6 text-sm leading-relaxed text-foreground/80 md:text-base">
            {t("p1")}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-foreground/80 md:text-base">
            {t("p2")}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="border border-border bg-card p-6"
            >
              <p className="font-display text-3xl text-primary md:text-4xl">
                {stat.value}
              </p>
              <p className="mt-2 text-xs uppercase tracking-wider text-muted-foreground">
                {t(stat.key)}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
