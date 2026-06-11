"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { MomentItem } from "@/data/slides";

type MomentsStoryProps = {
  title?: string;
  moments: MomentItem[];
  onProgressChange: (viewedCount: number) => void;
};

export function MomentsStory({
  title,
  moments,
  onProgressChange,
}: MomentsStoryProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const momentRefs = useRef<(HTMLElement | null)[]>([]);
  const [viewedMoments, setViewedMoments] = useState<Set<number>>(new Set());

  const markAsViewed = useCallback((index: number) => {
    setViewedMoments((current) => {
      if (current.has(index)) return current;

      const next = new Set(current);
      next.add(index);
      return next;
    });
  }, []);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const index = Number((entry.target as HTMLElement).dataset.momentIndex);
          if (!Number.isNaN(index)) markAsViewed(index);
        });
      },
      {
        root,
        threshold: 0.45,
      },
    );

    momentRefs.current.forEach((moment) => {
      if (moment) observer.observe(moment);
    });

    const handleScroll = () => {
      const distanceFromEnd = root.scrollHeight - root.scrollTop - root.clientHeight;
      if (distanceFromEnd < 80) markAsViewed(moments.length - 1);
    };

    root.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      root.removeEventListener("scroll", handleScroll);
    };
  }, [markAsViewed, moments.length]);

  useEffect(() => {
    onProgressChange(viewedMoments.size);
  }, [onProgressChange, viewedMoments]);

  return (
    <section className="relative h-[100dvh] overflow-hidden">
      <div
        ref={containerRef}
        className="moments-scroll h-full snap-y snap-mandatory overflow-y-auto overscroll-contain px-4 pb-28 pt-12"
        aria-label="Álbum dos cinco melhores momentos"
      >
        {moments.map((moment, index) => {
          const hasBeenViewed = viewedMoments.has(index);

          return (
            <article
              key={moment.id}
              ref={(node) => {
                momentRefs.current[index] = node;
              }}
              data-moment-index={index}
              className="flex min-h-[calc(100dvh-3rem)] snap-start flex-col justify-center py-5"
            >
              {index === 0 && (
                <div className="mb-4 flex items-end justify-between px-1">
                  <h2 className="text-3xl font-extrabold text-white">{title}</h2>
                  <span className="text-sm font-semibold text-[#ffc6a8]">
                    {String(index + 1).padStart(2, "0")} / {String(moments.length).padStart(2, "0")}
                  </span>
                </div>
              )}

              {index > 0 && (
                <div className="mb-3 flex justify-end px-1">
                  <span className="text-sm font-semibold text-[#ffc6a8]">
                    {String(index + 1).padStart(2, "0")} / {String(moments.length).padStart(2, "0")}
                  </span>
                </div>
              )}

              <motion.div
                initial={{ opacity: 0, y: 34, scale: 0.96 }}
                animate={
                  hasBeenViewed
                    ? { opacity: 1, y: 0, scale: 1 }
                    : { opacity: 0, y: 34, scale: 0.96 }
                }
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="relative h-[min(68dvh,590px)] min-h-[360px] overflow-hidden rounded-[1.75rem] border border-white/15 shadow-2xl shadow-black/40"
              >
                <Image
                  src={moment.image}
                  alt={`Foto de ${moment.title}`}
                  fill
                  sizes="(max-width: 430px) 92vw, 398px"
                  className="object-cover"
                  priority={index === 0}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-6">
                  <div className="mb-3 h-1 w-10 rounded-full bg-[#ff8fab] shadow-[0_0_12px_rgba(217,79,118,0.45)]" />
                  <h3 className="text-3xl font-extrabold text-white">{moment.title}</h3>
                  <p className="mt-2 max-w-xs text-base leading-relaxed text-slate-100">
                    {moment.description}
                  </p>
                </div>
              </motion.div>

              {index < moments.length - 1 && (
                <p className="mt-4 text-center text-xs font-medium uppercase text-white/45">
                  Role para continuar
                </p>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
