"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Star } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { SafeImage } from "@/components/ui/safe-image";
import type { Trainer } from "@/types";

export function TrainersPreview({ trainers }: { trainers: Trainer[] }) {
  const t = useTranslations("trainers");

  return (
    <section className="section-pad">
      <div className="container-page">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-4xl md:text-5xl">{t("title")}</h2>
            <p className="mt-3 text-muted-foreground">{t("subtitle")}</p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/trainers">{t("viewAll")}</Link>
          </Button>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {trainers.slice(0, 4).map((trainer, i) => (
            <motion.article
              key={trainer.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group overflow-hidden border border-border bg-card"
            >
              <Link href={`/trainers/${trainer.id}`}>
                <div className="relative aspect-[3/4] overflow-hidden">
                  <SafeImage
                    src={trainer.image}
                    alt={trainer.name}
                    fill
                    className="transition duration-500 group-hover:scale-105"
                    sizes="(max-width:768px) 50vw, 25vw"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                    <h3 className="font-display text-lg text-white tracking-wide">
                      {trainer.name}
                    </h3>
                    <p className="text-xs text-zinc-300">
                      {trainer.expertise.slice(0, 2).join(" · ")}
                    </p>
                    <div className="mt-2 flex items-center gap-1 text-accent">
                      <Star className="h-3.5 w-3.5 fill-current" />
                      <span className="text-xs font-semibold">{trainer.rating}</span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
