"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import {
  Users,
  DollarSign,
  BadgeCheck,
  ClipboardCheck,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useRouter } from "@/i18n/navigation";
import { useAuthStore } from "@/store";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatCurrency } from "@/lib/utils";
import type { AdminStats, Payment, Trainer, User, WorkoutProgram } from "@/types";

const revenueTrend = [
  { month: "Feb", revenue: 4200 },
  { month: "Mar", revenue: 5100 },
  { month: "Apr", revenue: 4800 },
  { month: "May", revenue: 6200 },
  { month: "Jun", revenue: 7100 },
  { month: "Jul", revenue: 7800 },
];

export default function AdminPage() {
  const t = useTranslations("admin");
  const common = useTranslations("common");
  const { user, isAuthenticated } = useAuthStore();
  const router = useRouter();
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [members, setMembers] = useState<User[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [trainers, setTrainers] = useState<Trainer[]>([]);
  const [programs, setPrograms] = useState<WorkoutProgram[]>([]);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
      return;
    }
    if (user && user.role !== "admin") {
      router.push("/dashboard");
    }
  }, [isAuthenticated, user, router]);

  useEffect(() => {
    Promise.all([
      fetch("/api/payments").then((r) => r.json()),
      fetch("/api/users").then((r) => r.json()),
      fetch("/api/trainers").then((r) => r.json()),
      fetch("/api/workouts").then((r) => r.json()),
      fetch("/api/memberships").then((r) => r.json()),
    ]).then(([pay, users, trainersData, workouts]) => {
      setStats(pay.stats);
      setPayments(pay.payments);
      setMembers(users);
      setTrainers(trainersData);
      setPrograms(workouts);
    });
  }, []);

  if (!user || user.role !== "admin") {
    return (
      <div className="container-page py-20 text-center text-muted-foreground">
        {common("loading")}
      </div>
    );
  }

  return (
    <div className="section-pad bg-surface">
      <div className="container-page space-y-8">
        <div>
          <h1 className="font-display text-4xl md:text-5xl">{t("title")}</h1>
          <p className="mt-2 text-muted-foreground">{t("analytics")}</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium normal-case tracking-normal">
                {t("totalMembers")}
              </CardTitle>
              <Users className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <p className="font-display text-3xl">{stats?.totalMembers ?? "—"}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium normal-case tracking-normal">
                {t("revenue")}
              </CardTitle>
              <DollarSign className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <p className="font-display text-3xl">
                {stats ? formatCurrency(stats.revenue) : "—"}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium normal-case tracking-normal">
                {t("activePlans")}
              </CardTitle>
              <BadgeCheck className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <p className="font-display text-3xl">{stats?.activePlans ?? "—"}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium normal-case tracking-normal">
                {t("attendance")}
              </CardTitle>
              <ClipboardCheck className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <p className="font-display text-3xl">{stats?.attendance ?? "—"}%</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="normal-case tracking-normal text-base">
              {t("revenue")}
            </CardTitle>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueTrend}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="revenue" fill="#E50914" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Tabs defaultValue="users">
          <TabsList className="flex h-auto flex-wrap">
            <TabsTrigger value="users">{t("manageMembers")}</TabsTrigger>
            <TabsTrigger value="trainers">{t("manageTrainers")}</TabsTrigger>
            <TabsTrigger value="programs">{t("managePrograms")}</TabsTrigger>
            <TabsTrigger value="payments">{t("payments")}</TabsTrigger>
          </TabsList>

          <TabsContent value="users">
            <AdminTable
              headers={[common("search") === "Search" ? "Name" : "Name", "Email", "Status", "Attendance"]}
              rows={members.map((m) => [
                m.name,
                m.email,
                <Badge key={m.id} variant={m.status === "active" ? "success" : "secondary"}>
                  {m.status}
                </Badge>,
                `${m.attendance}%`,
              ])}
            />
          </TabsContent>

          <TabsContent value="trainers">
            <AdminTable
              headers={["Name", "Expertise", "Experience", "Rating"]}
              rows={trainers.map((tr) => [
                tr.name,
                tr.expertise[0],
                `${tr.experience} yrs`,
                String(tr.rating),
              ])}
            />
          </TabsContent>

          <TabsContent value="programs">
            <AdminTable
              headers={["Title", "Category", "Level", "Trainer"]}
              rows={programs.map((p) => [
                p.title,
                p.category,
                p.level,
                p.trainer,
              ])}
            />
          </TabsContent>

          <TabsContent value="payments">
            <AdminTable
              headers={["Member", "Plan", "Amount", "Status", "Date"]}
              rows={payments.map((p) => [
                p.userName,
                p.planName,
                formatCurrency(p.amount),
                <Badge
                  key={p.id}
                  variant={
                    p.status === "paid"
                      ? "success"
                      : p.status === "failed"
                        ? "default"
                        : "secondary"
                  }
                >
                  {p.status}
                </Badge>,
                p.date,
              ])}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

function AdminTable({
  headers,
  rows,
}: {
  headers: string[];
  rows: (string | React.ReactNode)[][];
}) {
  return (
    <div className="overflow-x-auto border border-border bg-card">
      <table className="w-full min-w-[640px] text-sm">
        <thead>
          <tr className="border-b border-border bg-muted/40 text-start">
            {headers.map((h) => (
              <th key={h} className="px-4 py-3 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-border/70">
              {row.map((cell, j) => (
                <td key={j} className="px-4 py-3">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
