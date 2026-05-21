"use client";

import React from "react";
import { SajuAnalysisResult, ShishenInfo, PillarRelations, RelationType } from "../../types/fortune";
import ElementProgress, { ELEMENT_THEMES } from "./ElementProgress";
import { CalendarDays, Clock, Sparkles, Compass } from "lucide-react";

const SHISHEN_THEME: Record<ShishenInfo["category"], string> = {
  비겁: "bg-purple-950/60 text-purple-300 border-purple-700/40",
  식상: "bg-emerald-950/60 text-emerald-300 border-emerald-700/40",
  재성: "bg-amber-950/60 text-amber-300 border-amber-700/40",
  관성: "bg-red-950/60 text-red-300 border-red-700/40",
  인성: "bg-sky-950/60 text-sky-300 border-sky-700/40",
};

function ShishenBadge({ info }: { info: ShishenInfo }) {
  return (
    <span
      className={`inline-block text-[9px] font-bold px-1.5 py-0.5 rounded border mt-1 ${SHISHEN_THEME[info.category]}`}
      title={info.meaning}
    >
      {info.type}
    </span>
  );
}

const RELATION_THEME: Record<RelationType, string> = {
  천간합: "bg-emerald-950/70 text-emerald-300 border-emerald-700/50",
  천간충: "bg-red-950/70 text-red-300 border-red-700/50",
  지지합: "bg-teal-950/70 text-teal-300 border-teal-700/50",
  반합:   "bg-cyan-950/70 text-cyan-300 border-cyan-700/50",
  지지충: "bg-rose-950/70 text-rose-300 border-rose-700/50",
  형:     "bg-orange-950/70 text-orange-300 border-orange-700/50",
  파:     "bg-yellow-950/70 text-yellow-300 border-yellow-700/50",
  해:     "bg-violet-950/70 text-violet-300 border-violet-700/50",
  원진:   "bg-fuchsia-950/70 text-fuchsia-300 border-fuchsia-700/50",
  귀문:   "bg-indigo-950/70 text-indigo-300 border-indigo-700/50",
};

const PILLAR_LABELS = ["연주", "월주", "일주", "시주"];

function RelationBadges({ relations }: { relations: PillarRelations[] }) {
  const items: { label: string; type: RelationType; detail: string | null }[] = [];
  relations.forEach((rel, i) => {
    const label = PILLAR_LABELS[i] ?? `${i + 1}주`;
    for (const r of rel.stem)   items.push({ label, type: r.type, detail: r.detail });
    for (const r of rel.branch) items.push({ label, type: r.type, detail: r.detail });
  });
  if (items.length === 0) return null;
  return (
    <div className="flex flex-wrap gap-1 mt-1.5">
      {items.map((item, idx) => (
        <span
          key={idx}
          className={`inline-flex items-center gap-0.5 text-[9px] font-bold px-1.5 py-0.5 rounded border ${RELATION_THEME[item.type]}`}
          title={item.detail ?? undefined}
        >
          <span className="opacity-60">{item.label}</span>
          <span>{item.type}</span>
        </span>
      ))}
    </div>
  );
}

interface SajuTabProps {
  saju: SajuAnalysisResult;
}

export default function SajuTab({ saju }: SajuTabProps) {
  const { fourPillars, summary, daewunList, sewunList, wolunList, ilunList } = saju;

  const pillarList = [
    { key: "year", label: "연주 (Year / 조상)", data: fourPillars.year },
    { key: "month", label: "월주 (Month / 부모)", data: fourPillars.month },
    { key: "day", label: "일주 (Day / 본인)", data: fourPillars.day },
    { key: "hour", label: "시주 (Hour / 미래)", data: fourPillars.hour },
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* 1. Saju Four Pillars */}
      <div className="space-y-3">
        <h3 className="text-lg font-bold text-neutral-100 flex items-center gap-2">
          <Compass className="w-5 h-5 text-purple-400" />
          사주팔자 원국 (Four Pillars)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {pillarList.map(({ key, label, data }) => {
            if (!data) {
              return (
                <div
                  key={key}
                  className="p-5 rounded-2xl bg-neutral-950/20 border border-dashed border-neutral-800 flex flex-col items-center justify-center text-center min-h-[220px]"
                >
                  <Clock className="w-6 h-6 text-neutral-600 mb-2" />
                  <span className="text-xs font-semibold text-neutral-400 mb-1">{label}</span>
                  <span className="text-[10px] text-neutral-500 leading-relaxed max-w-[120px]">
                    태어난 시간을 입력하지 않았습니다.
                  </span>
                </div>
              );
            }

            const stemTheme = ELEMENT_THEMES[data.stem.element];
            const branchTheme = ELEMENT_THEMES[data.branch.element];

            return (
              <div
                key={key}
                className={`p-5 rounded-2xl bg-neutral-900/40 border border-neutral-800/80 shadow-md flex flex-col justify-between min-h-[220px] transition-all hover:border-purple-500/30 ${
                  key === "day" ? "ring-2 ring-purple-500/40 bg-purple-950/10" : ""
                }`}
              >
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-xs font-semibold text-neutral-400">{label}</span>
                    {key === "day" && (
                      <span className="text-[10px] font-bold text-purple-300 bg-purple-950 border border-purple-800/50 py-0.5 px-2 rounded-full">
                        본성 (일주)
                      </span>
                    )}
                  </div>

                  {/* Character visual display */}
                  <div className="grid grid-cols-2 gap-2 text-center my-3">
                    {/* Stem */}
                    <div className={`p-2.5 rounded-xl border ${stemTheme.bg} ${stemTheme.border} flex flex-col items-center`}>
                      <div className="text-xs text-neutral-400 font-medium mb-1">천간</div>
                      <div className="text-2xl font-bold text-neutral-100 flex flex-col items-center leading-none">
                        <span>{data.stem.korean}</span>
                        <span className="text-sm font-normal text-neutral-400 font-mono mt-0.5">
                          {data.stem.chinese}
                        </span>
                      </div>
                      <div className={`text-[10px] font-bold mt-1 ${stemTheme.text}`}>
                        {data.stem.element === 'Wood' ? '목(木)' : data.stem.element === 'Fire' ? '화(火)' : data.stem.element === 'Earth' ? '토(土)' : data.stem.element === 'Metal' ? '금(金)' : '수(水)'}
                      </div>
                      <ShishenBadge info={data.stemShishen} />
                    </div>

                    {/* Branch */}
                    <div className={`p-2.5 rounded-xl border ${branchTheme.bg} ${branchTheme.border} flex flex-col items-center`}>
                      <div className="text-xs text-neutral-400 font-medium mb-1">지지</div>
                      <div className="text-2xl font-bold text-neutral-100 flex flex-col items-center leading-none">
                        <span>{data.branch.korean}</span>
                        <span className="text-sm font-normal text-neutral-400 font-mono mt-0.5">
                          {data.branch.chinese}
                        </span>
                      </div>
                      <div className={`text-[10px] font-bold mt-1 ${branchTheme.text}`}>
                        {data.branch.element === 'Wood' ? '목(木)' : data.branch.element === 'Fire' ? '화(火)' : data.branch.element === 'Earth' ? '토(土)' : data.branch.element === 'Metal' ? '금(金)' : '수(水)'}
                        {data.branch.animal && ` (${data.branch.animal})`}
                      </div>
                      <ShishenBadge info={data.branchShishen} />
                      {/* 12운성 */}
                      <span className="text-[9px] text-neutral-500 mt-0.5">{data.twelveStar}</span>
                    </div>
                  </div>

                  {/* 지장간 + 공망 */}
                  <div className="flex items-center justify-between mt-1 px-0.5">
                    <span className="text-[9px] text-neutral-600">
                      지장간: {data.hiddenStems.join(" · ")}
                    </span>
                    {data.isGongmang && (
                      <span className="text-[9px] font-bold text-orange-400 border border-orange-700/50 rounded px-1 py-0.5">
                        공망
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-[11px] text-neutral-400 leading-relaxed border-t border-neutral-800/60 pt-2.5 mt-2">
                  {data.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Ohaeng Distribution & General Interpretation */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Five Elements Visualizer */}
        <div className="md:col-span-1 space-y-3">
          <h3 className="text-lg font-bold text-neutral-100 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-400" />
            오행 에너지 분포
          </h3>
          <ElementProgress energies={summary.energyDistribution} />
        </div>

        {/* General Interpretation */}
        <div className="md:col-span-2 space-y-3">
          <h3 className="text-lg font-bold text-neutral-100 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-400" />
            사주 종합 해독
          </h3>
          <div className="p-6 rounded-3xl bg-neutral-900/40 border border-neutral-800 backdrop-blur-sm space-y-4 h-[calc(100%-2.5rem)] flex flex-col justify-center">
            <div className="space-y-2">
              <span className="text-xs font-bold text-purple-300">핵심 본성</span>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-neutral-100">
                  {summary.dayMaster.korean}화 ({summary.dayMaster.chinese}) 일간
                </span>
                <span className="text-xs py-0.5 px-2.5 rounded-full bg-purple-950/60 text-purple-300 border border-purple-800/40">
                  태양의 성품
                </span>
              </div>
              <p className="text-sm text-neutral-400 leading-relaxed">
                {summary.dayMaster.description}
              </p>
            </div>
            <div className="border-t border-neutral-800/80 pt-4 space-y-2">
              <span className="text-xs font-bold text-amber-300">총평</span>
              <p className="text-sm text-neutral-200 leading-relaxed">
                {summary.generalInterpretation}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Daewun Timeline */}
      <div className="space-y-3">
        <h3 className="text-lg font-bold text-neutral-100 flex items-center gap-2">
          <CalendarDays className="w-5 h-5 text-purple-400" />
          평생 대운 흐름 (10년 주기 대운)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
          {daewunList.map((dw) => (
            <div
              key={dw.startAge}
              className={`p-4 rounded-2xl border transition-all ${
                dw.isCurrent
                  ? "bg-purple-950/20 border-purple-500 shadow-lg shadow-purple-950/30 ring-1 ring-purple-500/20"
                  : "bg-neutral-900/30 border-neutral-800 hover:border-neutral-700"
              }`}
            >
              <div className="flex justify-between items-center mb-2">
                <span
                  className={`text-[10px] font-bold py-0.5 px-2 rounded-full ${
                    dw.isCurrent
                      ? "bg-purple-500 text-white"
                      : "bg-neutral-800 text-neutral-400"
                  }`}
                >
                  {dw.isCurrent ? "현재 대운" : `${dw.startAge}세~`}
                </span>
                <span className="text-[10px] text-neutral-500 font-mono">
                  {dw.startAge}~{dw.endAge}세
                </span>
              </div>
              <div className="text-center text-[10px] text-neutral-500 font-mono mb-1">
                {dw.startYear} ~ {dw.endYear}
              </div>

              <div className="text-center my-2">
                <div className="flex items-center justify-center gap-1">
                  <h4 className="text-xl font-bold text-neutral-200">{dw.name}</h4>
                  {dw.isGongmang && (
                    <span className="text-[9px] font-bold text-orange-400 border border-orange-700/50 rounded px-1">공망</span>
                  )}
                </div>
                <p className="text-xs text-neutral-400 font-mono mt-0.5">{dw.chinese}</p>
                <div className="flex justify-center gap-2 mt-1.5 text-[9px]">
                  <div className="flex flex-col items-center gap-0.5">
                    <span className={`font-bold ${ELEMENT_THEMES[dw.stem.element].text}`}>{dw.stem.korean}</span>
                    <ShishenBadge info={dw.stemShishen} />
                  </div>
                  <span className="text-neutral-600 self-center">|</span>
                  <div className="flex flex-col items-center gap-0.5">
                    <span className={`font-bold ${ELEMENT_THEMES[dw.branch.element].text}`}>{dw.branch.korean}</span>
                    <ShishenBadge info={dw.branchShishen} />
                    <span className="text-neutral-500">{dw.twelveStar}</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-neutral-800/80 pt-2 mt-2 space-y-1">
                <p className="text-[11px] text-neutral-400 leading-relaxed">{dw.interpretation}</p>
                <RelationBadges relations={dw.relations} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Sewun Cycles */}
      <div className="space-y-3">
        <h3 className="text-lg font-bold text-neutral-100 flex items-center gap-2">
          <CalendarDays className="w-5 h-5 text-purple-400" />
          최근 연도별 운세 흐름 (세운)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
          {sewunList.map((sw) => (
            <div
              key={sw.year}
              className={`p-4 rounded-2xl border transition-all ${
                sw.isCurrent
                  ? "bg-pink-950/20 border-pink-500 shadow-lg shadow-pink-950/30 ring-1 ring-pink-500/20"
                  : "bg-neutral-900/30 border-neutral-800 hover:border-neutral-700"
              }`}
            >
              <div className="flex justify-between items-center mb-2">
                <span
                  className={`text-[10px] font-bold py-0.5 px-2 rounded-full ${
                    sw.isCurrent
                      ? "bg-pink-500 text-white"
                      : "bg-neutral-800 text-neutral-400"
                  }`}
                >
                  {sw.year}년
                </span>
                {sw.isCurrent && (
                  <span className="text-[9px] font-bold text-pink-400 uppercase">Current</span>
                )}
              </div>

              <div className="text-center my-3">
                <h4 className="text-xl font-bold text-neutral-200">{sw.name}</h4>
                <p className="text-xs text-neutral-400 font-mono mt-0.5">{sw.chinese}</p>
                <div className="flex justify-center gap-1.5 mt-2 text-[10px] font-bold">
                  <span className={ELEMENT_THEMES[sw.stem.element].text}>
                    {sw.stem.korean}
                  </span>
                  <span className="text-neutral-500">|</span>
                  <span className={ELEMENT_THEMES[sw.branch.element].text}>
                    {sw.branch.korean}
                  </span>
                </div>
              </div>

              <div className="border-t border-neutral-800/80 pt-2 mt-2 space-y-1">
                <p className="text-[11px] text-neutral-400 leading-relaxed">{sw.interpretation}</p>
                <RelationBadges relations={sw.relations} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 5. Wolun Cycles */}
      <div className="space-y-3">
        <h3 className="text-lg font-bold text-neutral-100 flex items-center gap-2">
          <CalendarDays className="w-5 h-5 text-pink-400" />
          이달 전후 월운 흐름 (월운)
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {wolunList.map((wl) => (
            <div
              key={`${wl.year}-${wl.month}`}
              className={`p-4 rounded-2xl border transition-all ${
                wl.isCurrent
                  ? "bg-rose-950/20 border-rose-400 shadow-lg shadow-rose-950/30 ring-1 ring-rose-400/20"
                  : "bg-neutral-900/30 border-neutral-800 hover:border-neutral-700"
              }`}
            >
              <div className="flex justify-between items-center mb-2">
                <span
                  className={`text-[10px] font-bold py-0.5 px-2 rounded-full ${
                    wl.isCurrent
                      ? "bg-rose-500 text-white"
                      : "bg-neutral-800 text-neutral-400"
                  }`}
                >
                  {wl.year}.{String(wl.month).padStart(2, "0")}
                </span>
                {wl.isCurrent && (
                  <span className="text-[9px] font-bold text-rose-400 uppercase">이번달</span>
                )}
              </div>
              <div className="text-center my-3">
                <h4 className="text-xl font-bold text-neutral-200">{wl.name}</h4>
                <p className="text-xs text-neutral-400 font-mono mt-0.5">{wl.chinese}</p>
                <div className="flex justify-center gap-1.5 mt-2 text-[10px] font-bold">
                  <span className={ELEMENT_THEMES[wl.stem.element].text}>{wl.stem.korean}</span>
                  <span className="text-neutral-500">|</span>
                  <span className={ELEMENT_THEMES[wl.branch.element].text}>{wl.branch.korean}</span>
                </div>
              </div>
              <div className="border-t border-neutral-800/80 pt-2 mt-2 space-y-1.5">
                <p className="text-[10px] text-neutral-500 leading-relaxed">{wl.interpretation}</p>
                {wl.personalInterp.split("\n").map((line, i) => (
                  <p key={i} className="text-[10px] leading-relaxed text-neutral-300">{line}</p>
                ))}
                <RelationBadges relations={wl.relations} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 6. Ilun Cycles */}
      <div className="space-y-3">
        <h3 className="text-lg font-bold text-neutral-100 flex items-center gap-2">
          <CalendarDays className="w-5 h-5 text-amber-400" />
          오늘 전후 일운 흐름 (일운)
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3">
          {ilunList.map((il) => (
            <div
              key={il.date}
              className={`p-3 rounded-2xl border transition-all ${
                il.isCurrent
                  ? "bg-amber-950/20 border-amber-400 shadow-lg shadow-amber-950/30 ring-1 ring-amber-400/20"
                  : "bg-neutral-900/30 border-neutral-800 hover:border-neutral-700"
              }`}
            >
              <div className="text-center mb-2">
                <span
                  className={`text-[10px] font-bold py-0.5 px-1.5 rounded-full ${
                    il.isCurrent
                      ? "bg-amber-500 text-white"
                      : "bg-neutral-800 text-neutral-400"
                  }`}
                >
                  {il.date.slice(5)}
                </span>
              </div>
              <div className="text-center my-2">
                <h4 className="text-lg font-bold text-neutral-200">{il.name}</h4>
                <p className="text-[10px] text-neutral-400 font-mono mt-0.5">{il.chinese}</p>
                <div className="flex justify-center gap-1 mt-1.5 text-[10px] font-bold">
                  <span className={ELEMENT_THEMES[il.stem.element].text}>{il.stem.korean}</span>
                  <span className="text-neutral-600">|</span>
                  <span className={ELEMENT_THEMES[il.branch.element].text}>{il.branch.korean}</span>
                </div>
              </div>
              <div className="border-t border-neutral-800/80 pt-1.5 mt-1.5 space-y-1">
                <p className="text-[9px] text-neutral-500 leading-relaxed">{il.interpretation}</p>
                {il.personalInterp.split("\n").map((line, i) => (
                  <p key={i} className="text-[9px] leading-relaxed text-neutral-300">{line}</p>
                ))}
                <RelationBadges relations={il.relations} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
