import { setRequestLocale } from "next-intl/server";
import { GallerySection } from "@/components/home/gallery-section";

export default async function GalleryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <GallerySection />;
}
