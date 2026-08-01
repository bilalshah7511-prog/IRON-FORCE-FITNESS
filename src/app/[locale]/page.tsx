import { setRequestLocale } from "next-intl/server";
import { HeroSection } from "@/components/home/hero-section";
import { AboutSection } from "@/components/home/about-section";
import { WhySection } from "@/components/home/why-section";
import { ProgramsPreview } from "@/components/home/programs-preview";
import { TrainersPreview } from "@/components/home/trainers-preview";
import { TransformationsSection } from "@/components/home/transformations-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { MembershipSection } from "@/components/home/membership-section";
import { GallerySection } from "@/components/home/gallery-section";
import { FaqSection } from "@/components/home/faq-section";
import { NewsletterSection } from "@/components/home/newsletter-section";
import { workoutService } from "@/services/workoutService";
import { trainerService } from "@/services/trainerService";
import { membershipService } from "@/services/membershipService";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [programs, trainers, plans] = await Promise.all([
    workoutService.getAll(),
    trainerService.getAll(),
    membershipService.getAll(),
  ]);

  return (
    <>
      <HeroSection />
      <AboutSection />
      <WhySection />
      <ProgramsPreview programs={programs} />
      <TrainersPreview trainers={trainers} />
      <TransformationsSection />
      <TestimonialsSection />
      <MembershipSection plans={plans} />
      <GallerySection />
      <FaqSection />
      <NewsletterSection />
    </>
  );
}
