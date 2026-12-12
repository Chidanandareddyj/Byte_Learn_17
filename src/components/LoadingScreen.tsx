"use client";

import { useEffect, useState } from "react";
import { PythagorasFigure } from "@/components/ChalkFigures";

interface LoadingScreenProps {
  prompt?: string;
  /** Handwritten kicker above the heading. */
  label?: string;
  heading?: string;
  /** Caption next to the progress bar. */
  statusLabel?: string;
}

export function LoadingScreen({
  prompt,
  label = "give us a moment…",
  heading = "Setting up your lesson",
  statusLabel = "Sending your question",
}: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return Math.min(prev + 0.4, 100);
      });
    }, 800);

    return () => clearInterval(interval);
  }, []);

  const displayedProgress = Math.round(progress);

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center overflow-hidden px-4 text-chalk"
      style={{ background: "radial-gradient(ellipse 80% 70% at 50% 35%, var(--glow) 0%, var(--slate) 75%)" }}
    >
      <div aria-hidden="true" className="pointer-events-none absolute left-[8%] top-[12%] hidden font-serif italic text-[40px] text-blue opacity-30 -rotate-6 sm:block">ζ(s) = Σ n⁻ˢ</div>
      <div aria-hidden="true" className="pointer-events-none absolute bottom-[12%] right-[8%] hidden font-serif italic text-[40px] text-pink opacity-30 rotate-3 sm:block">∫ e^(−x²) dx = √π</div>

      <p className="hand text-[30px] text-yellow">{label}</p>
      <h2 className="mt-1 px-2 text-center font-serif italic text-[33px] leading-tight sm:text-[40px] md:text-[52px]">{heading}</h2>

      <div className="board mt-7 flex h-[200px] w-full max-w-[560px] items-center justify-center p-5 sm:mt-8 sm:h-[240px] sm:p-6 md:h-[320px]">
        <PythagorasFigure className="h-full w-auto motion-safe:animate-pulse" />
      </div>

      {prompt && (
        <p className="mt-6 max-w-[560px] break-words px-2 text-center text-[16px] text-muted-foreground sm:text-[17px]">
          “{prompt.length > 120 ? `${prompt.slice(0, 120)}…` : prompt}”
        </p>
      )}

      <div className="mt-6 w-full max-w-[480px]">
        <div className="flex justify-between mono-label">
          <span>{statusLabel}</span>
          <span>{displayedProgress}%</span>
        </div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-chalk/15">
          <div className="h-full rounded-full bg-yellow transition-all duration-500" style={{ width: `${displayedProgress}%` }} />
        </div>
      </div>
    </div>
  );
}
