"use client";

import React, { useState } from "react";
import { RelationshipTips, CompatibilityDetail } from "../../types/fortune";
import { Users, AlertCircle, Sparkles, Heart, Briefcase, Award, ChevronDown, ChevronUp } from "lucide-react";

interface RelationshipTabProps {
  relationshipTips: RelationshipTips;
}

export default function RelationshipTab({ relationshipTips }: RelationshipTabProps) {
  const [activeCompatId, setActiveCompatId] = useState<string | null>(null);

  const toggleCompat = (id: string) => {
    setActiveCompatId(activeCompatId === id ? null : id);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* 1. Relationship Guidelines */}
      <div className="p-6 rounded-3xl bg-neutral-900/40 border border-neutral-800 backdrop-blur-sm">
        <h3 className="text-lg font-bold text-neutral-100 flex items-center gap-2 mb-4">
          <Users className="w-5 h-5 text-purple-400" />
          대인관계 가이드라인
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {relationshipTips.generalGuidelines.map((guideline, index) => (
            <div
              key={index}
              className="flex items-start gap-3 p-4 rounded-2xl bg-neutral-950/40 border border-neutral-900"
            >
              <span className="flex items-center justify-center w-5 h-5 rounded-full bg-purple-950 border border-purple-800 text-[10px] font-bold text-purple-300 mt-0.5">
                {index + 1}
              </span>
              <p className="text-xs text-neutral-300 leading-relaxed">{guideline}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Best / Challenging Matches */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Best Match */}
        <div className="p-6 rounded-3xl bg-gradient-to-br from-emerald-950/10 to-neutral-900/40 border border-emerald-500/20 shadow-lg">
          <h3 className="text-lg font-bold text-emerald-400 flex items-center gap-2 mb-4">
            <Heart className="w-5 h-5" />
            최상의 연분 (Best Match)
          </h3>
          <div className="space-y-4">
            {relationshipTips.bestMatches.map((match, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/10 space-y-2"
              >
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-neutral-200">
                    MBTI: {match.mbti}
                  </span>
                  <span className="text-neutral-500">•</span>
                  <span className="text-sm font-bold text-neutral-200">
                    별자리: {match.zodiac === 'Virgo' ? '처녀자리 (Virgo)' : match.zodiac}
                  </span>
                </div>
                <p className="text-xs text-neutral-300 leading-relaxed">
                  {match.reason}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Challenging Match */}
        <div className="p-6 rounded-3xl bg-gradient-to-br from-rose-950/10 to-neutral-900/40 border border-rose-500/20 shadow-lg">
          <h3 className="text-lg font-bold text-rose-400 flex items-center gap-2 mb-4">
            <AlertCircle className="w-5 h-5" />
            주의와 노력이 필요한 관계 (Challenging)
          </h3>
          <div className="space-y-4">
            {relationshipTips.challengingMatches.map((match, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-rose-950/20 border border-rose-500/10 space-y-2"
              >
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-neutral-200">
                    MBTI: {match.mbti}
                  </span>
                  <span className="text-neutral-500">•</span>
                  <span className="text-sm font-bold text-neutral-200">
                    별자리: {match.zodiac === 'Leo' ? '사자자리 (Leo)' : match.zodiac}
                  </span>
                </div>
                <p className="text-xs text-neutral-300 leading-relaxed">
                  {match.reason}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. Detailed Interactive Compatibilities */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-neutral-100 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-purple-400" />
          상세 상대방 궁합 분석
        </h3>

        <div className="space-y-4">
          {relationshipTips.detailedCompatibilities.map((compat) => {
            const compId = `${compat.targetMbti}-${compat.targetZodiac}-${compat.targetBloodType}`;
            const isOpen = activeCompatId === compId;

            return (
              <div
                key={compId}
                className={`rounded-2xl border transition-all ${
                  isOpen
                    ? "bg-neutral-900/60 border-purple-500/40"
                    : "bg-neutral-900/30 border-neutral-800 hover:border-neutral-700/60"
                }`}
              >
                {/* Header */}
                <button
                  onClick={() => toggleCompat(compId)}
                  className="w-full p-5 flex justify-between items-center text-left"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-neutral-200">
                        {compat.targetMbti}형 | {compat.targetZodiac === 'Virgo' ? '처녀자리' : compat.targetZodiac === 'Leo' ? '사자자리' : compat.targetZodiac} | {compat.targetBloodType}형
                      </span>
                      <span
                        className={`text-[10px] font-bold py-0.5 px-2.5 rounded-full ${
                          compat.relationType === "BEST"
                            ? "bg-emerald-950/60 text-emerald-400 border border-emerald-800/60"
                            : compat.relationType === "GOOD"
                            ? "bg-purple-950/60 text-purple-300 border border-purple-800/60"
                            : compat.relationType === "NORMAL"
                            ? "bg-blue-950/60 text-blue-300 border border-blue-800/60"
                            : "bg-rose-950/60 text-rose-300 border border-rose-800/60"
                        }`}
                      >
                        {compat.relationType === "BEST"
                          ? "천생연분"
                          : compat.relationType === "GOOD"
                          ? "좋음"
                          : compat.relationType === "NORMAL"
                          ? "보통"
                          : "대비 필요"}
                      </span>
                    </div>
                    <p className="text-xs text-neutral-400 font-semibold">{compat.summary}</p>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <span className="text-[10px] text-neutral-500 block">종합 지수</span>
                      <span className="text-sm font-bold text-neutral-200">
                        {compat.scores.overall}점
                      </span>
                    </div>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-neutral-400" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-neutral-400" />
                    )}
                  </div>
                </button>

                {/* Body Details */}
                {isOpen && (
                  <div className="p-5 border-t border-neutral-800 space-y-6 animate-slideDown">
                    {/* Score grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-xl bg-black/40 border border-neutral-900">
                      {[
                        { label: "종합 지수", val: compat.scores.overall, icon: Sparkles, color: "text-purple-400", bar: "bg-purple-500" },
                        { label: "연애 지수", val: compat.scores.romance, icon: Heart, color: "text-pink-400", bar: "bg-pink-500" },
                        { label: "우정 지수", val: compat.scores.friendship, icon: Users, color: "text-blue-400", bar: "bg-blue-500" },
                        { label: "협업 지수", val: compat.scores.work, icon: Briefcase, color: "text-amber-400", bar: "bg-amber-500" },
                      ].map((score, idx) => {
                        const Icon = score.icon;
                        return (
                          <div key={idx} className="space-y-1.5">
                            <span className="text-[10px] text-neutral-400 flex items-center gap-1">
                              <Icon className="w-3.5 h-3.5 text-neutral-500" />
                              {score.label}
                            </span>
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-bold text-neutral-200">{score.val}%</span>
                            </div>
                            <div className="w-full h-1.5 rounded-full bg-neutral-950 overflow-hidden">
                              <div className={`h-full ${score.bar}`} style={{ width: `${score.val}%` }} />
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Description grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-1.5">
                        <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
                          상생 궁합 (Synergy)
                        </h4>
                        <p className="text-xs text-neutral-300 leading-relaxed bg-emerald-950/5 border border-emerald-500/10 p-3.5 rounded-xl">
                          {compat.synergy}
                        </p>
                      </div>

                      <div className="space-y-1.5">
                        <h4 className="text-xs font-bold text-rose-400 uppercase tracking-wider">
                          갈등 예방 주의점 (Cautions)
                        </h4>
                        <p className="text-xs text-neutral-300 leading-relaxed bg-rose-950/5 border border-rose-500/10 p-3.5 rounded-xl">
                          {compat.cautions}
                        </p>
                      </div>
                    </div>

                    {/* Communication tips */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold text-purple-300 uppercase tracking-wider flex items-center gap-1.5">
                        <Award className="w-3.5 h-3.5" />
                        소통 핵심 비결 (Communication Tips)
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {compat.communicationTips.map((tip, index) => (
                          <div
                            key={index}
                            className="text-xs text-neutral-300 leading-relaxed bg-black/20 p-3 rounded-xl border border-neutral-900"
                          >
                            💡 {tip}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
