"use client";

import { useEffect, useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import {
  Activity,
  CalendarDays,
  Flame,
  CreditCard,
  Calculator,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Link, useRouter } from "@/i18n/navigation";
import { useAuthStore } from "@/store";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { MembershipPlan, WorkoutRecord } from "@/types";

const chartData = [
  { day: "Mon", calories: 420 },
  { day: "Tue", calories: 510 },
  { day: "Wed", calories: 380 },
  { day: "Thu", calories: 560 },
  { day: "Fri", calories: 490 },
  { day: "Sat", calories: 620 },
  { day: "Sun", calories: 300 },
];

const schedule = [
  { day: "Mon", session: "Iron Foundation Strength", time: "07:00" },
  { day: "Wed", session: "Inferno HIIT Burn", time: "18:30" },
  { day: "Fri", session: "Flow & Restore Yoga", time: "19:00" },
  { day: "Sat", session: "Power Hypertrophy Split", time: "09:00" },
];

export default function DashboardPage() {
  const t = useTranslations("dashboard");
  const common = useTranslations("common");
  const { user, isAuthenticated } = useAuthStore();
  const router = useRouter();
  const [records, setRecords] = useState<WorkoutRecord[]>([]);
  const [plan, setPlan] = useState<MembershipPlan | null>(null);
  const [height, setHeight] = useState("175");
  const [weight, setWeight] = useState("78");
  const [bmi, setBmi] = useState<number | null>(null);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
      return;
    }
    if (user?.role === "admin") {
      router.push("/admin");
    }
  }, [isAuthenticated, user, router]);

  useEffect(() => {
    if (!user) return;
    fetch("/api/workouts")
      .then(() =>
        fetch("/api/memberships").then((r) => r.json()).then((plans: MembershipPlan[]) => {
          const found = plans.find((p) => p.id === user.membershipId) || null;
          setPlan(found);
        })
      );
    // mock records for current user from local data via workouts API pattern
    setRecords([
      {
        id: "wr1",
        userId: user.id,
        workoutId: "w1",
        workoutTitle: "Iron Foundation Strength",
        date: "2026-07-28",
        duration: 60,
        calories: 450,
        completed: true,
      },
      {
        id: "wr2",
        userId: user.id,
        workoutId: "w2",
        workoutTitle: "Inferno HIIT Burn",
        date: "2026-07-26",
        duration: 45,
        calories: 520,
        completed: true,
      },
      {
        id: "wr3",
        userId: user.id,
        workoutId: "w4",
        workoutTitle: "Flow & Restore Yoga",
        date: "2026-07-24",
        duration: 50,
        calories: 220,
        completed: true,
      },
    ]);
  }, [user]);

  const progress = useMemo(() => {
    if (!user) return 0;
    return Math.min(100, Math.round((user.workoutsCompleted / 80) * 100));
  }, [user]);

  function calcBmi() {
    const h = Number(height) / 100;
    const w = Number(weight);
    if (!h || !w) return;
    setBmi(Number((w / (h * h)).toFixed(1)));
  }

  if (!user) {
    return (
      <div className="container-page py-20 text-center text-muted-foreground">
        {common("loading")}
      </div>
    );
  }

  return (
    <div className="section-pad bg-surface">
      <div className="container-page space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-4xl md:text-5xl">{t("title")}</h1>
            <p className="mt-2 text-muted-foreground">
              {t("welcome")}, {user.name}
            </p>
          </div>
          <Button asChild>
            <Link href="/programs">{t("tracking")}</Link>
          </Button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium normal-case tracking-normal">
                {t("activeMembership")}
              </CardTitle>
              <CreditCard className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <p className="font-display text-2xl">
                {plan?.name || t("noMembership")}
              </p>
              <Badge className="mt-2" variant={user.status === "active" ? "success" : "secondary"}>
                {user.status}
              </Badge>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium normal-case tracking-normal">
                {t("workoutProgress")}
              </CardTitle>
              <Activity className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <p className="font-display text-2xl">{progress}%</p>
              <Progress value={progress} className="mt-3" />
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium normal-case tracking-normal">
                {t("caloriesBurned")}
              </CardTitle>
              <Flame className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <p className="font-display text-2xl">
                {user.caloriesBurned.toLocaleString()}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium normal-case tracking-normal">
                {t("attendance")}
              </CardTitle>
              <CalendarDays className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <p className="font-display text-2xl">{user.attendance}%</p>
              <Progress value={user.attendance} className="mt-3" />
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="charts">
          <TabsList>
            <TabsTrigger value="charts">{t("charts")}</TabsTrigger>
            <TabsTrigger value="tracking">{t("tracking")}</TabsTrigger>
            <TabsTrigger value="bmi">{t("bmi")}</TabsTrigger>
            <TabsTrigger value="schedule">{t("schedule")}</TabsTrigger>
          </TabsList>

          <TabsContent value="charts">
            <Card>
              <CardHeader>
                <CardTitle className="normal-case tracking-normal text-base">
                  {t("weekly")}
                </CardTitle>
              </CardHeader>
              <CardContent className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="cal" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#E50914" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#E50914" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Area
                      type="monotone"
                      dataKey="calories"
                      stroke="#E50914"
                      fill="url(#cal)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="tracking">
            <Card>
              <CardHeader>
                <CardTitle className="normal-case tracking-normal text-base">
                  {t("recentWorkouts")}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {records.map((r) => (
                  <div
                    key={r.id}
                    className="flex flex-wrap items-center justify-between gap-2 border border-border p-4"
                  >
                    <div>
                      <p className="font-semibold">{r.workoutTitle}</p>
                      <p className="text-xs text-muted-foreground">
                        {r.date} · {r.duration} min · {r.calories} kcal
                      </p>
                    </div>
                    <Badge variant={r.completed ? "success" : "secondary"}>
                      {r.completed ? "Done" : "Missed"}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="bmi">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 normal-case tracking-normal text-base">
                  <Calculator className="h-4 w-4" />
                  {t("bmi")}
                </CardTitle>
              </CardHeader>
              <CardContent className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-2">
                  <Label>{t("height")}</Label>
                  <Input value={height} onChange={(e) => setHeight(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>{t("weight")}</Label>
                  <Input value={weight} onChange={(e) => setWeight(e.target.value)} />
                </div>
                <div className="flex items-end">
                  <Button className="w-full" onClick={calcBmi}>
                    {t("calculate")}
                  </Button>
                </div>
                {bmi !== null && (
                  <div className="sm:col-span-3 border border-border p-4">
                    <p className="text-sm text-muted-foreground">{t("yourBmi")}</p>
                    <p className="font-display text-4xl text-primary">{bmi}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="schedule">
            <Card>
              <CardHeader>
                <CardTitle className="normal-case tracking-normal text-base">
                  {t("schedule")}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {schedule.map((s) => (
                  <div
                    key={s.day}
                    className="flex items-center justify-between border border-border p-4"
                  >
                    <div>
                      <p className="font-semibold">{s.session}</p>
                      <p className="text-xs text-muted-foreground">{s.day}</p>
                    </div>
                    <Badge variant="outline">{s.time}</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
