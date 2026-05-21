"use client";

import React, { useState } from "react";
import SajuInputForm from "../components/SajuInputForm";
import PersonalityTab from "../components/PersonalityTab";
import SajuTab from "../components/SajuTab";
import RelationshipTab from "../components/RelationshipTab";
import { FortuneInput, FortuneResult } from "../../types/fortune";
import { computeSaju } from "../lib/saju";
import { buildDaewunList, buildSewunList, buildWolunList, buildIlunList } from "../lib/daewun";
import { MBTI_TABLE } from "../data/mbti";
import { ZODIAC_TABLE, getZodiacSign } from "../data/zodiac";
import { BLOOD_TYPE_TABLE } from "../data/bloodType";
import { buildSynthesis, buildRelationshipTips } from "../data/synthesis";
import { Compass, Sparkles, RefreshCw, Cookie } from "lucide-react";

const CURRENT_YEAR = 2026;
const CURRENT_MONTH = 5;
const CURRENT_DAY = 21;

export default function Home() {
  const [resultData, setResultData] = useState<FortuneResult | null>(null);
  const [activeTab, setActiveTab] = useState<"personality" | "saju" | "relationship">("personality");
  const [isLoading, setIsLoading] = useState(false);

  const handleFormSubmit = (input: FortuneInput) => {
    setIsLoading(true);

    setTimeout(() => {
      const [year, month, day] = input.birthDate.split("-").map(Number);

      // 1. 사주 계산 (manseryeok)
      const saju = computeSaju(input);

      // 2. 대운 / 세운 계산
      const hour = input.birthTime ? Number(input.birthTime.split(":")[0]) : 0;
      const minute = input.birthTime ? Number(input.birthTime.split(":")[1] ?? 0) : 0;
      const gongmangSet = new Set<string>(saju.gongmang);

      // 원국 4주 (합충형파해 계산용)
      const fp = saju.fourPillars;
      const natalPillars = [
        { stem: fp.year.stem.korean,  branch: fp.year.branch.korean,  label: "연주" },
        { stem: fp.month.stem.korean, branch: fp.month.branch.korean, label: "월주" },
        { stem: fp.day.stem.korean,   branch: fp.day.branch.korean,   label: "일주" },
        ...(fp.hour ? [{ stem: fp.hour.stem.korean, branch: fp.hour.branch.korean, label: "시주" }] : []),
      ];

      saju.daewunList = buildDaewunList(
        saju.fourPillars.month.name,
        input.gender,
        year, month, day, hour, minute,
        CURRENT_YEAR,
        saju.summary.dayMaster.element,
        saju.summary.dayMaster.yinYang,
        saju.summary.dayMaster.korean,
        gongmangSet,
        natalPillars
      );
      saju.sewunList = buildSewunList(CURRENT_YEAR, natalPillars);
      saju.wolunList = buildWolunList(CURRENT_YEAR, CURRENT_MONTH, saju.summary.dayMaster.element, saju.summary.dayMaster.yinYang, natalPillars);
      saju.ilunList = buildIlunList(CURRENT_YEAR, CURRENT_MONTH, CURRENT_DAY, saju.summary.dayMaster.element, saju.summary.dayMaster.yinYang, natalPillars);

      // 3. 별자리 판별 (생년월일 기준)
      const zodiacSign = getZodiacSign(month, day);
      const zodiac = ZODIAC_TABLE[zodiacSign];

      // 4. MBTI / 혈액형 프로필
      const mbti = input.mbti ? MBTI_TABLE[input.mbti] : null;
      const bloodType = input.bloodType ? BLOOD_TYPE_TABLE[input.bloodType] : null;

      // 5. 융합 분석 & 인간관계 팁
      const synthesis = buildSynthesis(
        input.mbti ?? null,
        zodiacSign,
        input.bloodType ?? null,
        saju.summary.dayMaster.element
      );
      if (!input.mbti) {
        synthesis.conflictPoints.push(
          "성격 정보가 부족하여 갈등 분석이 제한적입니다. 본인의 MBTI를 입력해 보세요."
        );
      }
      const relationshipTips = buildRelationshipTips(input.mbti ?? null);

      const result: FortuneResult = {
        userId: `user_${input.birthDate.replace(/-/g, "")}`,
        saju,
        psychology: {
          mbti: mbti!,
          zodiac,
          bloodType: bloodType!,
        },
        synthesis,
        relationshipTips,
      };

      setResultData(result);
      setIsLoading(false);
    }, 800);
  };

  const handleReset = () => {
    setResultData(null);
    setActiveTab("personality");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a0712] via-[#0f0b1a] to-[#08050d] text-neutral-100 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-5xl mx-auto space-y-10">
        {/* Header */}
        <header className="text-center space-y-4">
          <div className="inline-flex items-center justify-center p-3 rounded-full bg-purple-950/40 border border-purple-500/20 text-purple-400 shadow-lg shadow-purple-900/10">
            <Cookie className="w-10 h-10 animate-pulse text-amber-400" />
          </div>
          <div className="space-y-1">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-purple-400 via-pink-400 to-amber-300 bg-clip-text text-transparent">
              SajuCookie
            </h1>
            <p className="text-sm md:text-base text-purple-300 font-semibold tracking-wider uppercase">
              사주 & 성격 융합 분석 솔루션
            </p>
          </div>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-amber-400 mx-auto rounded-full" />
        </header>

        {/* Content */}
        <main className="transition-all duration-500">
          {!resultData ? (
            <div className="space-y-6">
              <SajuInputForm onSubmit={handleFormSubmit} isLoading={isLoading} />
              <div className="text-center">
                <span className="text-[10px] text-neutral-500 italic block">
                  SajuCookie v1.0.0 | Designed with SajuAgent & PsychologyAgent
                </span>
              </div>
            </div>
          ) : (
            <div className="space-y-8 animate-fadeIn">
              {/* Reset & Summary info panel */}
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4 p-4 md:p-5 rounded-2xl bg-neutral-900/40 border border-purple-500/10 backdrop-blur-md">
                <div className="space-y-1 text-center sm:text-left">
                  <h3 className="text-sm font-bold text-purple-300">
                    해독된 운명 파일: {resultData.userId}
                  </h3>
                  <p className="text-xs text-neutral-400">
                    기준일: {new Date(resultData.saju.birthDateTime.solar).toLocaleDateString()} | 성별:{" "}
                    {resultData.saju.birthDateTime.gender === "Male" ? "남성 (乾命)" : "여성 (坤命)"} | 시간:{" "}
                    {resultData.saju.birthDateTime.isHourKnown ? "입력됨" : "모름 (3주 계산)"}
                  </p>
                </div>
                <button
                  onClick={handleReset}
                  className="py-2 px-4 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-xs font-semibold text-neutral-200 transition-all flex items-center gap-1.5 active:scale-95"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  새로운 분석 하기
                </button>
              </div>

              {/* Custom Animated Tabs */}
              <div className="flex p-1.5 rounded-2xl bg-neutral-950 border border-neutral-800">
                {[
                  { id: "personality" as const, label: "성격 유추", desc: "MBTI & 융합 분석", icon: Compass },
                  { id: "saju" as const, label: "생애 주기별 조언", desc: "만세력 & 대운/세운", icon: Sparkles },
                  { id: "relationship" as const, label: "인간관계 팁", desc: "궁합 & 소통 비법", icon: RefreshCw },
                ].map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex-1 py-3 px-2 rounded-xl transition-all flex flex-col items-center justify-center gap-1 text-center ${
                        isActive
                          ? "bg-purple-900/30 border border-purple-500/30 text-purple-200 shadow-md shadow-purple-950/20"
                          : "text-neutral-500 hover:text-neutral-300"
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${isActive ? "text-purple-400 animate-pulse" : ""}`} />
                      <span className="text-xs font-bold block">{tab.label}</span>
                      <span className="text-[9px] opacity-60 hidden md:block">{tab.desc}</span>
                    </button>
                  );
                })}
              </div>

              {/* Tab Contents */}
              <div className="min-h-[500px]">
                {activeTab === "personality" && (
                  <PersonalityTab
                    mbti={resultData.psychology.mbti}
                    zodiac={resultData.psychology.zodiac}
                    bloodType={resultData.psychology.bloodType}
                    synthesis={resultData.synthesis}
                  />
                )}
                {activeTab === "saju" && <SajuTab saju={resultData.saju} />}
                {activeTab === "relationship" && (
                  <RelationshipTab relationshipTips={resultData.relationshipTips} />
                )}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

