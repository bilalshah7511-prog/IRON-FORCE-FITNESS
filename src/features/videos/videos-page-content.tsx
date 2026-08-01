"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Play } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { fitnessVideos, type FitnessVideo } from "@/data/videos";
import { cn } from "@/lib/utils";

function thumbnailUrl(youtubeId: string) {
  return `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;
}

function VideoCard({
  video,
  active,
  onSelect,
}: {
  video: FitnessVideo;
  active: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "group overflow-hidden border text-start transition",
        active
          ? "border-primary bg-card shadow-[0_0_0_1px_var(--primary)]"
          : "border-border bg-card hover:border-primary/60"
      )}
    >
      <div className="relative aspect-video overflow-hidden bg-muted">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={thumbnailUrl(video.youtubeId)}
          alt={video.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-black/35">
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/60 bg-black/45 text-white backdrop-blur-sm">
            <Play className="h-4 w-4 fill-current" />
          </span>
        </div>
      </div>
      <div className="p-4">
        <div className="mb-2 flex items-center gap-2">
          <Badge variant="secondary">{video.category}</Badge>
          <span className="text-xs text-muted-foreground">{video.duration}</span>
        </div>
        <h3 className="font-display text-lg tracking-wide">{video.title}</h3>
      </div>
    </button>
  );
}

export function VideosPageContent() {
  const t = useTranslations("videos");
  const [active, setActive] = useState(fitnessVideos[0]);
  const [playing, setPlaying] = useState(false);

  function selectVideo(video: FitnessVideo) {
    setActive(video);
    setPlaying(true);
  }

  return (
    <div className="section-pad bg-surface">
      <div className="container-page">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10 max-w-2xl"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-primary">
            Iron Force Media
          </p>
          <h1 className="font-display text-4xl md:text-6xl">{t("title")}</h1>
          <p className="mt-4 text-muted-foreground">{t("subtitle")}</p>
          <Button className="mt-6" asChild>
            <Link href="/register">{t("cta")}</Link>
          </Button>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div className="overflow-hidden border border-border bg-card">
            <div className="relative aspect-video bg-black">
              {playing ? (
                <iframe
                  key={active.youtubeId}
                  src={`https://www.youtube.com/embed/${active.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
                  title={active.title}
                  className="absolute inset-0 h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setPlaying(true)}
                  className="group absolute inset-0"
                  aria-label={`Play ${active.title}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={thumbnailUrl(active.youtubeId)}
                    alt={active.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 transition group-hover:bg-black/50">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/70 bg-primary text-white shadow-lg transition group-hover:scale-105">
                      <Play className="ms-0.5 h-7 w-7 fill-current" />
                    </span>
                  </div>
                </button>
              )}
            </div>
            <div className="p-5">
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <Badge>{active.category}</Badge>
                <Badge variant="outline">{active.duration}</Badge>
              </div>
              <h2 className="font-display text-2xl tracking-wide">
                {active.title}
              </h2>
            </div>
          </div>

          <div className="grid max-h-[720px] gap-4 overflow-y-auto scrollbar-thin sm:grid-cols-2 lg:grid-cols-1">
            {fitnessVideos.map((video) => (
              <VideoCard
                key={video.id}
                video={video}
                active={active.id === video.id}
                onSelect={() => selectVideo(video)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
