"use client";

import React from "react";
import { ElementEnergy, FiveElement } from "../../types/fortune";

export const ELEMENT_THEMES: Record<
  FiveElement,
  {
    korean: string;
    chinese: string;
    text: string;
    bg: string;
    border: string;
    fill: string;
  }
> = {
  Wood: {
    korean: "목",
    chinese: "木",
    text: "text-emerald-400",
    bg: "bg-emerald-950/40",
    border: "border-emerald-500/30",
    fill: "bg-emerald-500",
  },
  Fire: {
    korean: "화",
    chinese: "火",
    text: "text-rose-400",
    bg: "bg-rose-950/40",
    border: "border-rose-500/30",
    fill: "bg-rose-500",
  },
  Earth: {
    korean: "토",
    chinese: "土",
    text: "text-amber-400",
    bg: "bg-amber-950/40",
    border: "border-amber-500/30",
    fill: "bg-amber-500",
  },
  Metal: {
    korean: "금",
    chinese: "金",
    text: "text-slate-300",
    bg: "bg-slate-800/40",
    border: "border-slate-500/30",
    fill: "bg-slate-400",
  },
  Water: {
    korean: "수",
    chinese: "水",
    text: "text-blue-400",
    bg: "bg-blue-950/40",
    border: "border-blue-500/30",
    fill: "bg-blue-500",
  },
};

interface ElementProgressProps {
  energies: ElementEnergy[];
}

export default function ElementProgress({ energies }: ElementProgressProps) {
  // Sort energies by percentage/score desc to highlight dominant elements
  const sortedEnergies = [...energies].sort((a, b) => b.percentage - a.percentage);

  return (
    <div className="space-y-4">
      {sortedEnergies.map((energy) => {
        const theme = ELEMENT_THEMES[energy.element];
        return (
          <div
            key={energy.element}
            className={`p-4 rounded-2xl border ${theme.bg} ${theme.border} transition-all duration-300 hover:scale-[1.01]`}
          >
            <div className="flex justify-between items-center mb-2">
              <div className="flex items-center gap-2">
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs text-black ${theme.fill}`}
                >
                  {theme.chinese}
                </span>
                <span className="font-semibold text-neutral-200">
                  {energy.korean} ({energy.element})
                </span>
              </div>
              <div className="flex items-center gap-3 text-xs">
                <span className="text-neutral-400">
                  강도 점수: <strong className="text-neutral-200">{energy.score}</strong>
                </span>
                <span className={`font-bold ${theme.text}`}>
                  {energy.percentage.toFixed(1)}%
                </span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-2.5 rounded-full bg-neutral-900 overflow-hidden border border-neutral-800">
              <div
                className={`h-full rounded-full transition-all duration-1000 ${theme.fill}`}
                style={{ width: `${energy.percentage}%` }}
              />
            </div>

            <p className="mt-2 text-xs text-neutral-400 leading-relaxed">
              {energy.description}
            </p>
          </div>
        );
      })}
    </div>
  );
}
