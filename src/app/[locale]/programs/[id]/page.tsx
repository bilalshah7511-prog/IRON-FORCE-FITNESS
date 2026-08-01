import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SafeImage } from "@/components/ui/safe-image";
import { workoutService } from "@/services/workoutService";

export default async function ProgramDetailPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("programs");
  const program = await workoutService.getById(id);
  if (!program) notFound();

  return (
    <div className="section-pad">
      <div className="container-page grid gap-10 lg:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden border border-border">
          <SafeImage
            src={program.image}
            alt={program.title}
            fill
            priority
            sizes="(max-width:1024px) 100vw, 50vw"
          />
        </div>
        <div>
          <div className="mb-4 flex gap-2">
            <Badge>{program.category}</Badge>
            <Badge variant="outline">{program.level}</Badge>
          </div>
          <h1 className="font-display text-4xl md:text-5xl">{program.title}</h1>
          <p className="mt-4 text-muted-foreground">{program.description}</p>
          <dl className="mt-8 grid grid-cols-2 gap-4 text-sm">
            <div className="border border-border p-4">
              <dt className="text-muted-foreground">{t("duration")}</dt>
              <dd className="mt-1 font-semibold">{program.duration}</dd>
            </div>
            <div className="border border-border p-4">
              <dt className="text-muted-foreground">{t("trainer")}</dt>
              <dd className="mt-1 font-semibold">{program.trainer}</dd>
            </div>
            <div className="border border-border p-4">
              <dt className="text-muted-foreground">{t("calories")}</dt>
              <dd className="mt-1 font-semibold">{program.calories}</dd>
            </div>
            <div className="border border-border p-4">
              <dt className="text-muted-foreground">{t("sessions")}</dt>
              <dd className="mt-1 font-semibold">{program.sessions}</dd>
            </div>
          </dl>
          <div className="mt-8 flex gap-3">
            <Button asChild>
              <Link href="/membership">{t("details")}</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/programs">{t("viewAll")}</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
