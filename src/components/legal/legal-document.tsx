import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";

type LegalKind = "privacy" | "terms";

export async function LegalDocument({
  locale,
  kind,
}: {
  locale: string;
  kind: LegalKind;
}) {
  setRequestLocale(locale);
  const t = await getTranslations("legalPages");

  const title = kind === "privacy" ? t("privacyTitle") : t("termsTitle");
  const intro = kind === "privacy" ? t("privacyIntro") : t("termsIntro");
  const sectionsKey =
    kind === "privacy" ? "privacySections" : "termsSections";
  const raw = t.raw(sectionsKey) as { title: string; body: string }[];
  const updatedDate = "August 2, 2026";

  return (
    <div className="section-pad bg-surface">
      <div className="container-page max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">
          Iron Force Fitness
        </p>
        <h1 className="mt-3 font-display text-4xl md:text-6xl">{title}</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          {t("updated")}: {updatedDate}
        </p>
        <p className="mt-8 text-base leading-relaxed text-foreground/90">
          {intro}
        </p>

        <div className="mt-10 space-y-8">
          {raw.map((section, index) => (
            <section key={section.title} className="border-b border-border pb-8">
              <h2 className="font-display text-2xl tracking-wide">
                <span className="me-2 text-primary">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {section.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                {section.body}
              </p>
            </section>
          ))}
        </div>

        <Button className="mt-10" variant="outline" asChild>
          <Link href="/">{t("back")}</Link>
        </Button>
      </div>
    </div>
  );
}
