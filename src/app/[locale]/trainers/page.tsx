import { getTranslations, setRequestLocale } from "next-intl/server";
import { Star } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { trainerService } from "@/services/trainerService";
import { Badge } from "@/components/ui/badge";
import { SafeImage } from "@/components/ui/safe-image";

export default async function TrainersPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("trainers");
  const trainers = await trainerService.getAll();

  return (
    <div className="section-pad">
      <div className="container-page">
        <div className="mb-10 max-w-2xl">
          <h1 className="font-display text-4xl md:text-6xl">{t("title")}</h1>
          <p className="mt-3 text-muted-foreground">{t("subtitle")}</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {trainers.map((trainer) => (
            <Link
              key={trainer.id}
              href={`/trainers/${trainer.id}`}
              className="group overflow-hidden border border-border bg-card transition hover:border-primary"
            >
              <div className="relative aspect-[3/4]">
                <SafeImage
                  src={trainer.image}
                  alt={trainer.name}
                  fill
                  className="transition duration-500 group-hover:scale-105"
                  sizes="(max-width:768px) 50vw, 33vw"
                />
              </div>
              <div className="p-5">
                <h2 className="font-display text-xl tracking-wide">
                  {trainer.name}
                </h2>
                <div className="mt-2 flex flex-wrap gap-1">
                  {trainer.expertise.slice(0, 2).map((e) => (
                    <Badge key={e} variant="secondary">
                      {e}
                    </Badge>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">
                    {trainer.experience} {t("experience")}
                  </span>
                  <span className="flex items-center gap-1 text-accent">
                    <Star className="h-3.5 w-3.5 fill-current" />
                    {trainer.rating}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
