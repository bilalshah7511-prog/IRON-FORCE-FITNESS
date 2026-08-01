"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SafeImage } from "@/components/ui/safe-image";
import type { WorkoutProgram } from "@/types";

export function ProgramsPreview({ programs }: { programs: WorkoutProgram[] }) {
  const t = useTranslations("programs");

  return (
    <section className="section-pad bg-surface">
      <div className="container-page">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-4xl md:text-5xl">{t("title")}</h2>
            <p className="mt-3 text-muted-foreground">{t("subtitle")}</p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/programs">{t("viewAll")}</Link>
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {programs.slice(0, 3).map((program, i) => (
            <motion.article
              key={program.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group overflow-hidden border border-border bg-card"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <SafeImage
                  src={program.image}
                  alt={program.title}
                  fill
                  className="transition duration-500 group-hover:scale-105"
                  sizes="(max-width:768px) 100vw, 33vw"
                />
              </div>
              <div className="p-5">
                <div className="mb-3 flex gap-2">
                  <Badge variant="secondary">{program.category}</Badge>
                  <Badge variant="outline">{program.level}</Badge>
                </div>
                <h3 className="font-display text-xl tracking-wide">{program.title}</h3>
                <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                  {program.description}
                </p>
                <Button className="mt-4" variant="ghost" asChild>
                  <Link href={`/programs/${program.id}`}>{t("details")}</Link>
                </Button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
