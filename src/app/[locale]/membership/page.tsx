import { setRequestLocale } from "next-intl/server";
import { MembershipSection } from "@/components/home/membership-section";
import { membershipService } from "@/services/membershipService";

export default async function MembershipPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const plans = await membershipService.getAll();

  return <MembershipSection plans={plans} showCompare />;
}
