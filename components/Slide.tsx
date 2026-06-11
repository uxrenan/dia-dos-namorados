"use client";

import { motion } from "framer-motion";
import { MomentsStory } from "@/components/MomentsStory";
import type { MomentItem, SlideContent } from "@/data/slides";

type SlideProps = {
  slide: SlideContent;
  moments: MomentItem[];
  onMomentsProgressChange: (viewedCount: number) => void;
};

export function Slide({
  slide,
  moments,
  onMomentsProgressChange,
}: SlideProps) {
  if (slide.type === "moments") {
    return (
      <MomentsStory
        title={slide.title}
        moments={moments}
        onProgressChange={onMomentsProgressChange}
      />
    );
  }

  return (
    <motion.section
      className="flex h-[100dvh] flex-col justify-center px-6 pb-24 pt-16"
      initial={{ opacity: 0, y: 26, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.98 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      <div className="decor-circle left-[-30px] top-[130px] h-24 w-24 bg-[#d94f76]/70" />
      <div className="decor-circle right-[-28px] top-[260px] h-28 w-28 bg-[#8a1c3d]/70" />
      <div className="decor-circle bottom-[170px] left-[40%] h-20 w-20 bg-[#ffc6a8]/50" />

      {slide.type === "intro" && (
        <div className="space-y-5">
          <p className="text-5xl font-extrabold leading-tight text-white">{slide.title}</p>
          <p className="max-w-xs text-xl font-medium leading-relaxed text-slate-200">{slide.subtitle}</p>
        </div>
      )}

      {slide.type === "stat" && (
        <div className="space-y-6">
          <p className="text-4xl font-extrabold leading-tight text-white">{slide.title}</p>
          <p className="max-w-sm text-lg leading-relaxed text-slate-200">{slide.subtitle}</p>
        </div>
      )}

      {slide.type === "highlight" && (
        <div className="space-y-5">
          <h2 className="text-3xl font-bold text-white">{slide.title}</h2>
          <div className="highlight-tag glass inline-block rounded-3xl px-5 py-3 text-4xl font-extrabold">
            {slide.highlight}
          </div>
          <p className="max-w-sm text-lg text-slate-200">{slide.subtitle}</p>
        </div>
      )}

      {slide.type === "quote" && (
        <div>
          <p className="text-5xl font-extrabold leading-tight text-white">{slide.title}</p>
        </div>
      )}

      {slide.type === "season" && (
        <div className="space-y-5">
          <h2 className="text-3xl font-bold text-white">{slide.title}</h2>
          <ul className="space-y-3">
            {slide.items?.map((item) => (
              <li key={item} className="glass rounded-2xl px-4 py-3 text-lg font-semibold text-slate-100">
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}

      {slide.type === "final" && (
        <div className="space-y-5">
          <p className="text-4xl font-extrabold leading-tight text-white">{slide.title}</p>
          <p className="text-sm text-slate-300">Toque no botao para abrir sua carta.</p>
        </div>
      )}
    </motion.section>
  );
}
