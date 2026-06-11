"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useMemo, useState } from "react";
import { AudioFloatingControl } from "@/components/AudioFloatingControl";
import { LetterModal } from "@/components/LetterModal";
import { ProgressBar } from "@/components/ProgressBar";
import { Slide } from "@/components/Slide";
import { useRelationshipAudio } from "@/context/AudioContext";
import { letterPlaceholder, relationshipSlides, topMoments } from "@/data/slides";

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isLetterOpen, setIsLetterOpen] = useState(false);
  const [viewedMomentsCount, setViewedMomentsCount] = useState(0);
  const { startAfterInteraction } = useRelationshipAudio();

  const activeSlide = relationshipSlides[currentSlide];
  const totalSlides = relationshipSlides.length;

  const isFirstSlide = currentSlide === 0;
  const isLastSlide = currentSlide === totalSlides - 1;
  const isMomentsSlide = activeSlide.type === "moments";
  const momentsComplete = viewedMomentsCount >= topMoments.length;
  const isNextDisabled = isMomentsSlide && !momentsComplete;
  const currentProgress = isMomentsSlide
    ? viewedMomentsCount / topMoments.length
    : 1;

  const handleMomentsProgressChange = useCallback((viewedCount: number) => {
    setViewedMomentsCount((current) => Math.max(current, viewedCount));
  }, []);

  const nextLabel = useMemo(() => {
    if (isFirstSlide) return "Comecar";
    if (isLastSlide) return "Abrir carta";
    return "Proximo";
  }, [isFirstSlide, isLastSlide]);

  const handleNext = async () => {
    if (isNextDisabled) return;

    if (isFirstSlide) {
      await startAfterInteraction();
    }

    if (isLastSlide) {
      setIsLetterOpen(true);
      return;
    }

    setDirection(1);
    setCurrentSlide((prev) => Math.min(prev + 1, totalSlides - 1));
  };

  const handlePrevious = () => {
    if (isFirstSlide) return;
    setDirection(-1);
    setCurrentSlide((prev) => Math.max(prev - 1, 0));
  };

  return (
    <main className="flex min-h-[100dvh] items-center justify-center px-3 py-0 md:px-8 md:py-6">
      <div className="story-wrapper glass rounded-none md:rounded-[2rem]">
        <ProgressBar
          total={totalSlides}
          current={currentSlide}
          currentProgress={currentProgress}
        />
        <AudioFloatingControl />

        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={activeSlide.id}
            custom={direction}
            initial={{ x: direction > 0 ? 40 : -40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: direction > 0 ? -40 : 40, opacity: 0 }}
            transition={{ duration: 0.38, ease: "easeInOut" }}
            className="h-full"
          >
            <Slide
              slide={activeSlide}
              moments={topMoments}
              onMomentsProgressChange={handleMomentsProgressChange}
            />
          </motion.div>
        </AnimatePresence>

        <div className="absolute bottom-0 left-0 z-30 w-full p-4 pb-5">
          <div className="navigation-glass glass flex items-center gap-3 rounded-2xl p-3">
            <button
              type="button"
              aria-label="Voltar slide"
              onClick={handlePrevious}
              disabled={isFirstSlide}
              className="secondary-button h-12 flex-1 rounded-xl text-base font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-40"
            >
              Voltar
            </button>
            <button
              type="button"
              aria-label="Proximo slide"
              onClick={handleNext}
              disabled={isNextDisabled}
              className="primary-button h-12 flex-1 rounded-xl px-4 text-base font-bold transition disabled:cursor-not-allowed disabled:opacity-60"
            >
              {nextLabel}
            </button>
          </div>
        </div>

        <LetterModal
          isOpen={isLetterOpen}
          letterText={letterPlaceholder}
          onClose={() => setIsLetterOpen(false)}
        />
      </div>
    </main>
  );
}
