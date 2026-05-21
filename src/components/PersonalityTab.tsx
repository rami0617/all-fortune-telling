"use client";

import React from "react";
import {
  MbtiProfile,
  ZodiacProfile,
  BloodTypeProfile,
  PersonalitySynthesis,
} from "../../types/fortune";
import { CheckCircle2, AlertTriangle, Eye, Compass, Heart, Award, ArrowUpRight } from "lucide-react";

interface PersonalityTabProps {
  mbti?: MbtiProfile | null;
  zodiac: ZodiacProfile;
  bloodType?: BloodTypeProfile | null;
  synthesis: PersonalitySynthesis;
}

export default function PersonalityTab({
  mbti,
  zodiac,
  bloodType,
  synthesis,
}: PersonalityTabProps) {
  return (
    <div className="space-y-8 animate-fadeIn">
      {/* 1. Profile Cards (Grid) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Western Zodiac (Always present) */}
        <div className="p-6 rounded-3xl bg-neutral-900/40 border border-purple-500/10 backdrop-blur-md shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-purple-400 bg-purple-950/50 py-1 px-2.5 rounded-full border border-purple-800/40">
                  Western Zodiac
                </span>
                <h3 className="text-xl font-bold text-neutral-100 mt-2">
                  {zodiac.koreanName}
                </h3>
              </div>
              <span className="text-xs text-neutral-400 font-mono">
                {zodiac.dateRange}
              </span>
            </div>
            <p className="text-xs text-neutral-400 leading-relaxed font-semibold mb-2">
              수호성: {zodiac.rulingPlanet} | 원소: {zodiac.element === 'Earth' ? '흙 (Earth)' : zodiac.element === 'Fire' ? '불 (Fire)' : zodiac.element === 'Air' ? '공기 (Air)' : '물 (Water)'}
            </p>
            <p className="text-sm text-neutral-300 leading-relaxed mb-4">
              {zodiac.summary}
            </p>
          </div>

          <div>
            {/* Keywords */}
            <div className="flex flex-wrap gap-1.5 mt-auto">
              {(zodiac.keywords || zodiac.fallbackTraits || []).map((keyword) => (
                <span
                  key={keyword}
                  className="text-xs py-1 px-2 bg-neutral-800/60 text-neutral-300 rounded-lg border border-neutral-700/50"
                >
                  #{keyword}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* MBTI (Defensive Fallback) */}
        {mbti ? (
          <div className="p-6 rounded-3xl bg-neutral-900/40 border border-purple-500/10 backdrop-blur-md shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-pink-400 bg-pink-950/50 py-1 px-2.5 rounded-full border border-pink-800/40">
                    MBTI Profile
                  </span>
                  <h3 className="text-xl font-bold text-neutral-100 mt-2">
                    {mbti.type} <span className="text-sm font-normal text-neutral-400">({mbti.title})</span>
                  </h3>
                </div>
                <span className="text-xs font-semibold text-neutral-400">
                  {mbti.englishTitle}
                </span>
              </div>
              <p className="text-sm text-neutral-300 leading-relaxed mb-4">
                {mbti.summary}
              </p>
            </div>

            <div>
              <div className="flex flex-wrap gap-1.5 mt-auto">
                {(mbti.keywords || mbti.fallbackTraits || []).map((keyword) => (
                  <span
                    key={keyword}
                    className="text-xs py-1 px-2 bg-neutral-800/60 text-neutral-300 rounded-lg border border-neutral-700/50"
                  >
                    #{keyword}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="p-6 rounded-3xl bg-neutral-950/10 border border-dashed border-purple-500/20 backdrop-blur-md shadow-xl flex flex-col justify-between items-center text-center py-10">
            <div className="space-y-3">
              <Award className="w-10 h-10 text-purple-600/60 mx-auto" />
              <h4 className="text-base font-bold text-neutral-300">MBTI 정보 없음</h4>
              <p className="text-xs text-neutral-500 max-w-[200px] leading-relaxed">
                분석기 홈으로 돌아가 MBTI를 입력하면 더 다채롭고 세분화된 분석 결과를 확인할 수 있습니다.
              </p>
            </div>
            <span className="text-xs text-neutral-400 italic mt-4">정적 기본 분석 진행됨</span>
          </div>
        )}

        {/* Blood Type (Defensive Fallback) */}
        {bloodType ? (
          <div className="p-6 rounded-3xl bg-neutral-900/40 border border-purple-500/10 backdrop-blur-md shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-950/50 py-1 px-2.5 rounded-full border border-amber-800/40">
                    Blood Type
                  </span>
                  <h3 className="text-xl font-bold text-neutral-100 mt-2">
                    {bloodType.type}형
                  </h3>
                </div>
              </div>
              <p className="text-sm text-neutral-300 leading-relaxed mb-4">
                {bloodType.summary}
              </p>
            </div>

            <div>
              <div className="flex flex-wrap gap-1.5 mt-auto">
                {(bloodType.keywords || bloodType.fallbackTraits || []).map((keyword) => (
                  <span
                    key={keyword}
                    className="text-xs py-1 px-2 bg-neutral-800/60 text-neutral-300 rounded-lg border border-neutral-700/50"
                  >
                    #{keyword}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="p-6 rounded-3xl bg-neutral-950/10 border border-dashed border-purple-500/20 backdrop-blur-md shadow-xl flex flex-col justify-between items-center text-center py-10">
            <div className="space-y-3">
              <Heart className="w-10 h-10 text-purple-600/60 mx-auto" />
              <h4 className="text-base font-bold text-neutral-300">혈액형 정보 없음</h4>
              <p className="text-xs text-neutral-500 max-w-[200px] leading-relaxed">
                혈액형을 입력하시면 신체 성향 및 소통 스타일과 연계된 융합 분석이 추가됩니다.
              </p>
            </div>
            <span className="text-xs text-neutral-400 italic mt-4">정적 기본 분석 진행됨</span>
          </div>
        )}
      </div>

      {/* 2. Combined Personality Synthesis */}
      <div className="p-6 md:p-8 rounded-3xl bg-gradient-to-br from-neutral-900 to-purple-950/20 border border-purple-500/20 shadow-2xl relative overflow-hidden">
        {/* Glow decoration */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col gap-6 relative z-10">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 bg-amber-950/50 py-1 px-3 rounded-full border border-amber-500/30">
              <Compass className="w-3.5 h-3.5" />
              성격 융합 분석 (Personality Synthesis)
            </span>
            <h2 className="text-2xl font-bold text-neutral-100 mt-3 mb-2">
              &quot;{synthesis.title}&quot;
            </h2>
            <p className="text-sm text-neutral-300 leading-relaxed">
              {synthesis.summary}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-purple-500/10">
            {/* Outer Manifestation */}
            <div className="p-4 rounded-2xl bg-neutral-950/50 border border-neutral-800">
              <h4 className="text-xs font-bold text-purple-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Eye className="w-3.5 h-3.5" />
                외적 성향 (Outer Personality)
              </h4>
              <p className="text-xs text-neutral-300 leading-relaxed">
                {synthesis.manifestation.outerPersonality}
              </p>
            </div>

            {/* Inner Manifestation */}
            <div className="p-4 rounded-2xl bg-neutral-950/50 border border-neutral-800">
              <h4 className="text-xs font-bold text-pink-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5" />
                내적 성향 (Inner Personality)
              </h4>
              <p className="text-xs text-neutral-300 leading-relaxed">
                {synthesis.manifestation.innerPersonality}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Synergy Points */}
            <div className="space-y-3">
              <h4 className="text-sm font-bold text-emerald-400 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                성향적 시너지 (Synergy)
              </h4>
              <ul className="space-y-2">
                {synthesis.synergyPoints.map((point, index) => (
                  <li
                    key={index}
                    className="text-xs text-neutral-300 flex items-start gap-2 leading-relaxed"
                  >
                    <span className="text-emerald-500/70 font-semibold">•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Conflict Points */}
            <div className="space-y-3">
              <h4 className="text-sm font-bold text-rose-400 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4" />
                내면적 갈등 (Conflict)
              </h4>
              <ul className="space-y-2">
                {synthesis.conflictPoints.map((point, index) => (
                  <li
                    key={index}
                    className="text-xs text-neutral-300 flex items-start gap-2 leading-relaxed"
                  >
                    <span className="text-rose-500/70 font-semibold">•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Growth Advice */}
          <div className="p-5 rounded-2xl bg-amber-950/10 border border-amber-500/20 mt-2">
            <h4 className="text-sm font-bold text-amber-400 flex items-center gap-1.5 mb-3">
              <ArrowUpRight className="w-4 h-4" />
              성장과 개선을 위한 제언 (Growth Advice)
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {synthesis.growthAdvice.map((advice, index) => (
                <div
                  key={index}
                  className="flex gap-2 text-xs text-neutral-300 leading-relaxed bg-black/20 p-3 rounded-xl border border-neutral-900"
                >
                  <span className="text-amber-400 font-bold">{index + 1}.</span>
                  <span>{advice}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
