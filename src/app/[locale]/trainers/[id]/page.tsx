import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Globe, Share2, Star, Users } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SafeImage } from "@/components/ui/safe-image";
import { trainerService } from "@/services/trainerService";

export default async function TrainerDetailPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("trainers");
  const trainer = await trainerService.getById(id);
  if (!trainer) notFound();

  return (
    <div className="section-pad">
      <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.2fr]">
        <div className="relative aspect-[3/4] overflow-hidden border border-border">
          <SafeImage
            src={trainer.image}
            alt={trainer.name}
            fill
            priority
            sizes="(max-width:1024px) 100vw, 40vw"
          />
        </div>
        <div>
          <h1 className="font-display text-4xl md:text-6xl">{trainer.name}</h1>
          <div className="mt-4 flex flex-wrap gap-2">
            {trainer.expertise.map((e) => (
              <Badge key={e}>{e}</Badge>
            ))}
          </div>
          <p className="mt-6 text-muted-foreground">{trainer.bio}</p>
          <dl className="mt-8 grid grid-cols-3 gap-4 text-center">
            <div className="border border-border p-4">
              <dt className="text-xs text-muted-foreground">{t("experience")}</dt>
              <dd className="mt-1 font-display text-2xl text-primary">
                {trainer.experience}
              </dd>
            </div>
            <div className="border border-border p-4">
              <dt className="text-xs text-muted-foreground">{t("rating")}</dt>
              <dd className="mt-1 flex items-center justify-center gap-1 font-display text-2xl text-accent">
                <Star className="h-5 w-5 fill-current" />
                {trainer.rating}
              </dd>
            </div>
            <div className="border border-border p-4">
              <dt className="text-xs text-muted-foreground">{t("clients")}</dt>
              <dd className="mt-1 font-display text-2xl">{trainer.clients}</dd>
            </div>
          </dl>
          <div className="mt-8">
            <h2 className="font-display text-lg tracking-wide">
              {t("certifications")}
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {trainer.certifications.map((c) => (
                <Badge key={c} variant="outline">
                  {c}
                </Badge>
              ))}
            </div>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild>
              <Link href="/membership">{t("book")}</Link>
            </Button>
            {trainer.social.instagram && (
              <a href={trainer.social.instagram} className="text-muted-foreground hover:text-primary">
                <Share2 />
              </a>
            )}
            {trainer.social.twitter && (
              <a href={trainer.social.twitter} className="text-muted-foreground hover:text-primary">
                <Globe />
              </a>
            )}
            {trainer.social.linkedin && (
              <a href={trainer.social.linkedin} className="text-muted-foreground hover:text-primary">
                <Users />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
