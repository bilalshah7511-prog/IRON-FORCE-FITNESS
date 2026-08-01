"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Check, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { MembershipPlan } from "@/types";
import { formatCurrency } from "@/lib/utils";
import { cn } from "@/lib/utils";

export function MembershipSection({
  plans,
  showCompare = true,
}: {
  plans: MembershipPlan[];
  showCompare?: boolean;
}) {
  const t = useTranslations("membership");
  const [selected, setSelected] = useState<MembershipPlan | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubscribe(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    setLoading(false);
    setSelected(null);
    toast.success(t("success"));
  }

  return (
    <section className="section-pad bg-surface" id="membership">
      <div className="container-page">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="font-display text-4xl md:text-5xl">{t("title")}</h2>
          <p className="mt-4 text-muted-foreground">{t("subtitle")}</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className={cn(
                "relative flex flex-col border bg-card p-6",
                plan.popular
                  ? "border-primary shadow-[0_0_0_1px_var(--primary)]"
                  : "border-border"
              )}
            >
              {plan.popular && (
                <Badge className="absolute -top-3 start-6">{t("popular")}</Badge>
              )}
              <h3 className="font-display text-2xl tracking-wide">{plan.name}</h3>
              <div className="mt-4 flex items-end gap-1">
                <span className="font-display text-5xl text-primary">
                  {formatCurrency(plan.price)}
                </span>
                <span className="mb-2 text-sm text-muted-foreground">
                  / {t("month")}
                </span>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">{t("trial")}</p>

              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    {f}
                  </li>
                ))}
              </ul>

              <Button
                className="mt-8 w-full"
                variant={plan.popular ? "default" : "outline"}
                onClick={() => setSelected(plan)}
              >
                <Sparkles className="h-4 w-4" />
                {t("select")}
              </Button>
            </motion.div>
          ))}
        </div>

        {showCompare && (
          <div className="mt-16 overflow-x-auto">
            <h3 className="mb-6 font-display text-2xl tracking-wide">
              {t("compare")}
            </h3>
            <table className="w-full min-w-[640px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-border text-start">
                  <th className="py-3 pe-4 font-medium text-muted-foreground">
                    {t("benefits")}
                  </th>
                  {plans.map((p) => (
                    <th key={p.id} className="py-3 px-4 font-display tracking-wide">
                      {p.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {Array.from(
                  new Set(plans.flatMap((p) => [...p.features, ...p.benefits]))
                )
                  .slice(0, 10)
                  .map((feature) => (
                    <tr key={feature} className="border-b border-border/60">
                      <td className="py-3 pe-4">{feature}</td>
                      {plans.map((p) => (
                        <td key={p.id} className="px-4 py-3 text-center">
                          {[...p.features, ...p.benefits].includes(feature) ? (
                            <Check className="mx-auto h-4 w-4 text-accent" />
                          ) : (
                            <span className="text-muted-foreground">—</span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t("modalTitle")}</DialogTitle>
            <DialogDescription>
              {selected?.name} — {formatCurrency(selected?.price || 0)}/{t("month")}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubscribe} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="sub-name">{t("name")}</Label>
              <Input id="sub-name" required placeholder="Alex Rivera" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="sub-email">{t("email")}</Label>
              <Input id="sub-email" type="email" required placeholder="you@email.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="sub-card">{t("card")}</Label>
              <Input id="sub-card" required placeholder="4242 4242 4242 4242" />
            </div>
            <DialogFooter>
              <Button type="submit" disabled={loading} className="w-full">
                {loading ? "..." : t("confirm")}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  );
}
