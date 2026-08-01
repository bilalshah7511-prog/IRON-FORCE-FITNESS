"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Quote } from "lucide-react";

const reviews = [
  {
    name: "Jordan Blake",
    role: "Premium Member",
    text: "Iron Force changed how I train. The coaching is elite and the atmosphere pushes you every session.",
  },
  {
    name: "Casey Dunn",
    role: "Elite Member",
    text: "Best facilities I've used. Recovery zone, programming, and community are next level.",
  },
  {
    name: "Morgan Lee",
    role: "Basic Member",
    text: "I started as a beginner and finally feel confident under the bar. Highly recommend.",
  },
];

export function TestimonialsSection() {
  const t = useTranslations("testimonials");

  return (
    <section className="section-pad">
      <div className="container-page">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="font-display text-4xl md:text-5xl">{t("title")}</h2>
          <p className="mt-4 text-muted-foreground">{t("subtitle")}</p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {reviews.map((review, i) => (
            <motion.blockquote
              key={review.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="border border-border bg-card p-6"
            >
              <Quote className="mb-4 h-6 w-6 text-primary" />
              <p className="text-sm leading-relaxed text-foreground/90">
                “{review.text}”
              </p>
              <footer className="mt-6">
                <p className="font-semibold">{review.name}</p>
                <p className="text-xs text-muted-foreground">{review.role}</p>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
