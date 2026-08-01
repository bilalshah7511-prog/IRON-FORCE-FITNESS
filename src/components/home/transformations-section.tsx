"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

const stories = [
  { name: "Alex R.", from: "92kg", to: "78kg", focus: "Fat Loss" },
  { name: "Sam C.", from: "62kg", to: "74kg", focus: "Muscle Gain" },
  { name: "Riley Q.", from: "Beginner", to: "Athlete", focus: "Performance" },
];

export function TransformationsSection() {
  const t = useTranslations("transformations");

  return (
    <section className="section-pad bg-brand-black text-white">
      <div className="container-page">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="font-display text-4xl md:text-5xl">{t("title")}</h2>
          <p className="mt-4 text-zinc-400">{t("subtitle")}</p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {stories.map((story, i) => (
            <motion.div
              key={story.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="border border-white/10 bg-white/5 p-6"
            >
              <p className="text-xs uppercase tracking-[0.25em] text-primary">
                {story.focus}
              </p>
              <h3 className="mt-3 font-display text-2xl tracking-wide">
                {story.name}
              </h3>
              <div className="mt-6 flex items-center justify-between text-sm">
                <div>
                  <p className="text-zinc-500">{t("before")}</p>
                  <p className="text-lg font-semibold">{story.from}</p>
                </div>
                <div className="h-px flex-1 mx-4 bg-primary/50" />
                <div className="text-end">
                  <p className="text-zinc-500">{t("after")}</p>
                  <p className="text-lg font-semibold text-accent">{story.to}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
