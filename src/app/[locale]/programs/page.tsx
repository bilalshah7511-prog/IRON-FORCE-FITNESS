"use client";

import { useEffect, useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { Check, ChevronDown, Heart, Search } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { SafeImage } from "@/components/ui/safe-image";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useFavoriteStore } from "@/store";
import type { WorkoutProgram } from "@/types";
import { cn } from "@/lib/utils";

const categories = [
  "all",
  "Weight Training",
  "Cardio",
  "CrossFit",
  "Yoga",
  "Personal Training",
];
const levels = ["all", "Beginner", "Intermediate", "Advanced"];

function FilterSelect({
  value,
  options,
  onChange,
  allLabel,
}: {
  value: string;
  options: string[];
  onChange: (v: string) => void;
  allLabel: string;
}) {
  const label = value === "all" ? allLabel : value;
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className="h-11 min-w-[160px] justify-between gap-2 rounded-xl px-4 font-medium"
        >
          <span className="truncate">{label}</span>
          <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-56">
        {options.map((option) => {
          const active = option === value;
          return (
            <DropdownMenuItem
              key={option}
              onClick={() => onChange(option)}
              className={cn(
                "justify-between",
                active &&
                  "bg-primary/10 text-primary focus:bg-primary/15 focus:text-primary"
              )}
            >
              {option === "all" ? allLabel : option}
              {active && <Check className="h-4 w-4" />}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default function ProgramsPage() {
  const t = useTranslations("programs");
  const [programs, setPrograms] = useState<WorkoutProgram[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [level, setLevel] = useState("all");
  const { favorites, toggleFavorite, isFavorite } = useFavoriteStore();

  useEffect(() => {
    const params = new URLSearchParams();
    if (category !== "all") params.set("category", category);
    if (level !== "all") params.set("level", level);
    if (search) params.set("search", search);
    setLoading(true);
    fetch(`/api/workouts?${params}`)
      .then((r) => r.json())
      .then((data) => setPrograms(data))
      .finally(() => setLoading(false));
  }, [category, level, search]);

  const filtered = useMemo(() => programs, [programs]);

  return (
    <div className="section-pad">
      <div className="container-page">
        <div className="mb-10 max-w-2xl">
          <h1 className="font-display text-4xl md:text-6xl">{t("title")}</h1>
          <p className="mt-3 text-muted-foreground">{t("subtitle")}</p>
        </div>

        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search className="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              className="ps-10"
              placeholder={t("search")}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <FilterSelect
            value={category}
            options={categories}
            onChange={setCategory}
            allLabel={t("all")}
          />
          <FilterSelect
            value={level}
            options={levels}
            onChange={setLevel}
            allLabel={t("all")}
          />
        </div>

        {favorites.length > 0 && (
          <p className="mb-4 text-sm text-muted-foreground">
            {t("favorites")}: {favorites.length}
          </p>
        )}

        {loading ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-80 w-full" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <p className="text-muted-foreground">{t("noResults")}</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((program) => (
              <article
                key={program.id}
                className="overflow-hidden border border-border bg-card"
              >
                <div className="relative aspect-[16/10]">
                  <SafeImage
                    src={program.image}
                    alt={program.title}
                    fill
                    sizes="(max-width:768px) 100vw, 33vw"
                  />
                  <Button
                    size="icon"
                    variant="secondary"
                    className="absolute end-3 top-3"
                    onClick={() => toggleFavorite(program.id)}
                    aria-label={t("favorite")}
                  >
                    <Heart
                      className={`h-4 w-4 ${isFavorite(program.id) ? "fill-primary text-primary" : ""}`}
                    />
                  </Button>
                </div>
                <div className="p-5">
                  <div className="mb-2 flex gap-2">
                    <Badge variant="secondary">{program.category}</Badge>
                    <Badge variant="outline">{program.level}</Badge>
                  </div>
                  <h2 className="font-display text-xl tracking-wide">
                    {program.title}
                  </h2>
                  <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                    {program.description}
                  </p>
                  <Button className="mt-4" variant="outline" asChild>
                    <Link href={`/programs/${program.id}`}>{t("details")}</Link>
                  </Button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
