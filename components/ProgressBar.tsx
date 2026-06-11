"use client";

type ProgressBarProps = {
  total: number;
  current: number;
  currentProgress?: number;
};

export function ProgressBar({
  total,
  current,
  currentProgress = 1,
}: ProgressBarProps) {
  return (
    <div className="absolute left-0 top-0 z-30 flex w-full gap-1.5 px-4 pt-4" aria-label="Progresso da retrospectiva">
      {Array.from({ length: total }).map((_, index) => {
        const progress =
          index < current ? 1 : index === current ? currentProgress : 0;

        return (
          <div
            key={`progress-${index}`}
            className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/20"
            aria-hidden="true"
          >
            <div
              className="progress-fill h-full rounded-full transition-[width] duration-500 ease-out"
              style={{ width: `${Math.max(0, Math.min(progress, 1)) * 100}%` }}
            />
          </div>
        );
      })}
    </div>
  );
}
