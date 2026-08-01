"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Share2, Globe, PlayCircle, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  const t = useTranslations("footer");
  const nav = useTranslations("nav");

  return (
    <footer className="border-t border-border bg-brand-black text-white">
      <div className="container-page section-pad grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <Image
              src="/brand/logo.png"
              alt="Iron Force"
              width={44}
              height={44}
              className="rounded-md"
            />
            <div>
              <p className="font-display text-lg tracking-wider">IRON FORCE</p>
              <p className="text-xs uppercase tracking-[0.25em] text-primary">
                Fitness
              </p>
            </div>
          </div>
          <p className="max-w-xs text-sm text-zinc-400">{t("tagline")}</p>
          <div className="flex gap-3">
            {[Share2, Globe, PlayCircle].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-md border border-white/10 text-zinc-300 transition hover:border-primary hover:text-primary"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-4 font-display text-sm tracking-wider text-white">
            {t("links")}
          </h4>
          <ul className="space-y-2 text-sm text-zinc-400">
            {[
              ["/", nav("home")],
              ["/programs", nav("programs")],
              ["/trainers", nav("trainers")],
              ["/membership", nav("membership")],
              ["/gallery", nav("gallery")],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="hover:text-primary">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-display text-sm tracking-wider text-white">
            {t("legal")}
          </h4>
          <ul className="space-y-2 text-sm text-zinc-400">
            <li>
              <Link href="/privacy" className="hover:text-primary">
                {t("privacy")}
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-primary">
                {t("terms")}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-display text-sm tracking-wider text-white">
            {t("contact")}
          </h4>
          <ul className="space-y-3 text-sm text-zinc-400">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 text-primary" />
              {t("address")}
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-primary" />
              +1 (555) 014-FORCE
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-primary" />
              hello@ironforce.fitness
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 text-center text-xs text-zinc-500">
        © {new Date().getFullYear()} IRON FORCE FITNESS. {t("rights")}
      </div>
    </footer>
  );
}
