import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  const t = useTranslations("common");

  return (
    <div className="container-page flex min-h-[60vh] flex-col items-center justify-center text-center">
      <p className="font-display text-7xl text-primary">404</p>
      <h1 className="mt-4 font-display text-3xl">{t("error404")}</h1>
      <p className="mt-2 text-muted-foreground">{t("error404Desc")}</p>
      <Button className="mt-8" asChild>
        <Link href="/">{t("goHome")}</Link>
      </Button>
    </div>
  );
}
