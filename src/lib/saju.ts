import { calculateSaju, getPillarByHangul } from "@fullstackfamily/manseryeok";
import type {
  FiveElement,
  YinYang,
  StemBranchDetail,
  PillarWithShishen,
  FourPillarsWithShishen,
  SajuSummary,
  SajuAnalysisResult,
  ElementEnergy,
  FortuneInput,
} from "../../types/fortune";
import {
  calcShishen,
  calcShishenFromBranch,
  getTwelveStar,
  getHiddenStems,
  getGongmang,
} from "./shishen";

const ELEMENT_MAP: Record<string, FiveElement> = {
  목: "Wood", 화: "Fire", 토: "Earth", 금: "Metal", 수: "Water",
};
const ELEMENT_KOREAN: Record<FiveElement, string> = {
  Wood: "목", Fire: "화", Earth: "토", Metal: "금", Water: "수",
};
const ELEMENT_DESC: Record<FiveElement, string> = {
  Wood:  "목(木) 기운은 성장, 창의, 인내를 상징합니다.",
  Fire:  "화(火) 기운은 열정, 표현력, 리더십을 상징합니다.",
  Earth: "토(土) 기운은 안정, 신뢰, 현실감각을 상징합니다.",
  Metal: "금(金) 기운은 결단력, 규율, 정의감을 상징합니다.",
  Water: "수(水) 기운은 지혜, 유연성, 직관력을 상징합니다.",
};

function toPillar(
  hangul: string,
  position: string,
  dayEl: FiveElement,
  dayYY: YinYang,
  dayStemKorean: string,
  gongmangSet: Set<string>,
  isDayPillar = false
): PillarWithShishen {
  const raw = getPillarByHangul(hangul);
  if (!raw) throw new Error(`알 수 없는 기둥: ${hangul}`);

  const stemEl: FiveElement   = ELEMENT_MAP[raw.tiangan.element] ?? "Wood";
  const branchEl: FiveElement = ELEMENT_MAP[raw.dizhi.element]   ?? "Water";
  const pillarYY: YinYang = raw.yinYang === "음" ? "Yin" : "Yang";
  const branchYY: YinYang = pillarYY === "Yin" ? "Yang" : "Yin";

  const stem: StemBranchDetail = {
    korean:  raw.tiangan.hangul,
    chinese: raw.tiangan.hanja,
    element: stemEl,
    yinYang: pillarYY,
  };
  const branch: StemBranchDetail = {
    korean:  raw.dizhi.hangul,
    chinese: raw.dizhi.hanja,
    element: branchEl,
    yinYang: branchYY,
    animal:  raw.dizhi.animal,
  };

  // 천간 십신 (일간 본인은 비견 고정)
  const stemShishen = isDayPillar
    ? calcShishen(dayEl, dayYY, dayEl, dayYY)
    : calcShishen(dayEl, dayYY, stemEl, pillarYY);

  // 지지 십신: 지장간 정기(正氣) 기준
  const branchShishen = calcShishenFromBranch(dayEl, dayYY, raw.dizhi.hangul);

  // 12운성
  const twelveStar = getTwelveStar(dayStemKorean, raw.dizhi.hangul);

  // 지장간 전체
  const hiddenStems = getHiddenStems(raw.dizhi.hangul);

  // 공망 여부 (일주 자신은 제외)
  const isGongmang = !isDayPillar && gongmangSet.has(raw.dizhi.hangul);

  return {
    name: raw.combined.hangul,
    chinese: raw.combined.hanja,
    stem,
    branch,
    description: `${position}주 ${raw.combined.hangul}(${raw.combined.hanja})`,
    stemShishen,
    branchShishen,
    twelveStar,
    hiddenStems,
    isGongmang,
  };
}

function calcEnergyDistribution(pillars: (PillarWithShishen | null)[]): ElementEnergy[] {
  const counts: Record<FiveElement, number> = { Wood: 0, Fire: 0, Earth: 0, Metal: 0, Water: 0 };
  pillars.forEach((p) => {
    if (!p) return;
    counts[p.stem.element]++;
    counts[p.branch.element]++;
  });
  const total = Object.values(counts).reduce((s, v) => s + v, 0) || 1;
  return (Object.keys(counts) as FiveElement[]).map((el) => ({
    element: el,
    korean: ELEMENT_KOREAN[el],
    percentage: (counts[el] / total) * 100,
    score: counts[el] * 12,
    description: counts[el] === 0
      ? `${ELEMENT_KOREAN[el]} 기운이 없어 보완이 필요합니다.`
      : ELEMENT_DESC[el],
  }));
}

function buildGeneralInterpretation(dayEl: FiveElement, dominant: FiveElement, isHourKnown: boolean): string {
  const base = isHourKnown ? "사주팔자(8글자)" : "삼주육자(6글자)";
  return `${base} 기준 분석입니다. 일간 ${ELEMENT_KOREAN[dayEl]}(${dayEl}) 기운이 중심이며, 전체적으로 ${ELEMENT_KOREAN[dominant]}(${dominant}) 기운이 가장 강합니다.`;
}

export function computeSaju(input: FortuneInput): SajuAnalysisResult {
  const [year, month, day] = input.birthDate.split("-").map(Number);
  const isHourKnown = !!input.birthTime;
  const hour   = isHourKnown ? Number(input.birthTime!.split(":")[0]) : 0;
  const minute = isHourKnown ? Number(input.birthTime!.split(":")[1] ?? 0) : 0;

  const raw = isHourKnown
    ? calculateSaju(year, month, day, hour, minute)
    : calculateSaju(year, month, day);

  // 일간 추출
  const dayRaw = getPillarByHangul(raw.dayPillar);
  if (!dayRaw) throw new Error("일주 데이터를 찾을 수 없습니다.");
  const dayEl: FiveElement  = ELEMENT_MAP[dayRaw.tiangan.element] ?? "Fire";
  const dayYY: YinYang      = dayRaw.yinYang === "음" ? "Yin" : "Yang";
  const dayStemKorean       = dayRaw.tiangan.hangul;
  const dayBranchKorean     = dayRaw.dizhi.hangul;

  // 공망 계산 (일주 기준)
  const gongmang = getGongmang(dayStemKorean, dayBranchKorean);
  const gongmangSet = new Set(gongmang);

  const yearPillar  = toPillar(raw.yearPillar,  "년", dayEl, dayYY, dayStemKorean, gongmangSet);
  const monthPillar = toPillar(raw.monthPillar, "월", dayEl, dayYY, dayStemKorean, gongmangSet);
  const dayPillar   = toPillar(raw.dayPillar,   "일", dayEl, dayYY, dayStemKorean, gongmangSet, true);
  const hourPillar  = isHourKnown && raw.hourPillar
    ? toPillar(raw.hourPillar, "시", dayEl, dayYY, dayStemKorean, gongmangSet)
    : null;

  const fourPillars: FourPillarsWithShishen = {
    year: yearPillar, month: monthPillar, day: dayPillar, hour: hourPillar,
  };

  const energyDistribution = calcEnergyDistribution([yearPillar, monthPillar, dayPillar, hourPillar]);
  const dominant = energyDistribution.reduce((a, b) => a.score >= b.score ? a : b).element;

  const summary: SajuSummary = {
    energyDistribution,
    dominantElement: dominant,
    dayMaster: dayPillar.stem,
    generalInterpretation: buildGeneralInterpretation(dayEl, dominant, isHourKnown),
  };

  return {
    birthDateTime: {
      solar: isHourKnown ? `${input.birthDate}T${input.birthTime}:00` : `${input.birthDate}T00:00:00`,
      gender: input.gender,
      isHourKnown,
    },
    fourPillars,
    summary,
    daewunList: [],
    sewunList: [],
    wolunList: [],
    ilunList: [],
    gongmang,
  };
}