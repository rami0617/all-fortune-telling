import { getPillarByHangul, getPillarById, getGapja, getSolarTermsByYear } from "@fullstackfamily/manseryeok";
import type { DaewunCycle, SewunCycle, WolunCycle, IlunCycle, StemBranchDetail, FiveElement, YinYang, ShishenInfo, TwelveStarType, PillarRelations } from "../../types/fortune";
import { calcShishen, calcShishenFromBranch, getTwelveStar, buildPersonalInterp, analyzePillarRelations } from "./shishen";

const ELEMENT_MAP: Record<string, FiveElement> = {
  목: "Wood", 화: "Fire", 토: "Earth", 금: "Metal", 수: "Water",
};

// 지지 → 사주월(인월=1, 묘월=2, ...)
const DIZHI_TO_SAJUMONTH: Record<string, number> = {
  인: 1, 묘: 2, 진: 3, 사: 4, 오: 5, 미: 6,
  신: 7, 유: 8, 술: 9, 해: 10, 자: 11, 축: 12,
};

// 사주월 → 해당 월 시작 절기 평균 날짜 (패키지 미지원 연도용)
const JEOLGI_AVG: Record<number, [number, number]> = {
  1: [2, 4],  2: [3, 6],  3: [4, 5],  4: [5, 6],
  5: [6, 6],  6: [7, 7],  7: [8, 7],  8: [9, 8],
  9: [10, 8], 10: [11, 7], 11: [12, 7], 12: [1, 6],
};

// 사주월 → 절기 이름 (패키지 지원 연도에서 날짜 조회용)
const JEOLGI_NAME: Record<number, string> = {
  1: "입춘", 2: "경칩", 3: "청명", 4: "입하",
  5: "망종", 6: "소서", 7: "입추", 8: "백로",
  9: "한로", 10: "입동", 11: "대설", 12: "소한",
};

const SUPPORTED_YEARS = new Set([2020,2021,2022,2023,2024,2025,2026,2027,2028,2029,2030]);

// 특정 연도+사주월의 절기 시작 시각을 Date로 반환
function getJeolgiDate(year: number, sajuMonth: number): Date {
  // 소한(사주월 12)은 1월에 속하므로 연도 조정
  const isJan = sajuMonth === 12; // 소한은 다음 해 1월
  const checkYear = isJan ? year + 1 : year;

  if (SUPPORTED_YEARS.has(checkYear)) {
    try {
      const terms = getSolarTermsByYear(checkYear);
      const name = JEOLGI_NAME[sajuMonth];
      const t = terms.find((x) => x.name === name);
      if (t) return new Date(checkYear, t.month - 1, t.day, t.hour, t.minute, 0);
    } catch {
      // fallthrough to average
    }
  }

  const [avgMonth, avgDay] = JEOLGI_AVG[sajuMonth];
  const targetYear = sajuMonth === 12 ? year + 1 : year;
  return new Date(targetYear, avgMonth - 1, avgDay, 12, 0, 0);
}

// 순행/역행 결정: 연간(年干) 음양 × 성별
// 양년+남자 or 음년+여자 → 순행(+1)
// 음년+남자 or 양년+여자 → 역행(-1)
function getDirection(
  birthYear: number,
  birthMonth: number,
  birthDay: number,
  gender: "Male" | "Female"
): 1 | -1 {
  const gapja = getGapja(birthYear, birthMonth, birthDay);
  const yearPillar = getPillarByHangul(gapja.yearPillar);
  const isYangGan = yearPillar?.yinYang === "양";
  const isMale = gender === "Male";
  return (isMale && isYangGan) || (!isMale && !isYangGan) ? 1 : -1;
}

// 대운수(첫 대운 시작 나이, 년 단위) 계산
// 순행: 다음 절기까지의 시간
// 역행: 이번 사주월 시작 절기까지의 시간
function calcDaewunStartAge(
  birthYear: number,
  birthMonth: number,
  birthDay: number,
  birthHour: number,
  birthMinute: number,
  sajuMonth: number,
  isForward: boolean
): number {
  const birthDate = new Date(birthYear, birthMonth - 1, birthDay, birthHour, birthMinute, 0);

  let targetDate: Date;
  if (isForward) {
    // 다음 사주월의 절기
    const nextSajuMonth = (sajuMonth % 12) + 1;
    const isNextYearWrap = sajuMonth === 12; // 소한→입춘: 연도 넘어감
    const targetYear = isNextYearWrap ? birthYear + 1 : birthYear;
    targetDate = getJeolgiDate(
      sajuMonth === 12 ? birthYear + 1 : birthYear,
      nextSajuMonth
    );
    void targetYear;
  } else {
    // 이번 사주월 시작 절기
    targetDate = getJeolgiDate(
      sajuMonth === 12 ? birthYear - 1 : birthYear,
      sajuMonth
    );
  }

  const diffSec = isForward
    ? (targetDate.getTime() - birthDate.getTime()) / 1000
    : (birthDate.getTime() - targetDate.getTime()) / 1000;

  // 3일 = 1년 규칙: 365.242196 / 3 일/년
  const SECS_PER_DAEWUN_YEAR = (365.242196 / 3.0) * 24 * 3600;
  const years = diffSec / SECS_PER_DAEWUN_YEAR;
  return Math.max(0, years);
}

function makeStemBranch(pillar: ReturnType<typeof getPillarById>, isStem: boolean): StemBranchDetail {
  if (!pillar) throw new Error("pillar undefined");
  const yinYang: YinYang = pillar.yinYang === "음" ? "Yin" : "Yang";
  if (isStem) {
    return {
      korean: pillar.tiangan.hangul,
      chinese: pillar.tiangan.hanja,
      element: ELEMENT_MAP[pillar.tiangan.element] ?? "Wood",
      yinYang,
    };
  }
  return {
    korean: pillar.dizhi.hangul,
    chinese: pillar.dizhi.hanja,
    element: ELEMENT_MAP[pillar.dizhi.element] ?? "Water",
    yinYang: yinYang === "Yin" ? "Yang" : "Yin",
    animal: pillar.dizhi.animal,
  };
}

const DAEWUN_INTERP: Record<FiveElement, string> = {
  Wood:  "목(木) 대운으로 성장과 창의적 확장의 시기입니다. 새로운 시도와 학습에 유리합니다.",
  Fire:  "화(火) 대운으로 열정과 활동이 정점에 달하는 시기입니다. 인정받고 두각을 드러낼 기회가 많습니다.",
  Earth: "토(土) 대운으로 안정과 내실을 다지는 시기입니다. 신중한 관리와 기반 구축이 이롭습니다.",
  Metal: "금(金) 대운으로 결단과 정리의 시기입니다. 실속을 챙기고 불필요한 것을 정리하면 유리합니다.",
  Water: "수(水) 대운으로 지혜와 유연성이 필요한 시기입니다. 감정 조절과 깊은 성찰이 도움이 됩니다.",
};

// 원국 사주 주(柱) 간단 표현 (합충형파해 계산용)
export interface NatalPillar { stem: string; branch: string; label: string; }

function calcNatalRelations(
  runStem: string, runBranch: string,
  natalPillars: NatalPillar[]
): PillarRelations[] {
  return natalPillars.map(np =>
    analyzePillarRelations(runStem, runBranch, np.stem, np.branch)
  );
}

export function buildDaewunList(
  monthPillarHangul: string,
  gender: "Male" | "Female",
  birthYear: number,
  birthMonth: number,
  birthDay: number,
  birthHour: number,
  birthMinute: number,
  currentYear: number,
  dayEl: FiveElement,
  dayYY: YinYang,
  dayStemKorean: string,
  gongmangSet: Set<string>,
  natalPillars: NatalPillar[]
): DaewunCycle[] {
  const monthPillar = getPillarByHangul(monthPillarHangul);
  if (!monthPillar) return [];

  const dir = getDirection(birthYear, birthMonth, birthDay, gender);
  const isForward = dir === 1;
  const sajuMonth = DIZHI_TO_SAJUMONTH[monthPillar.dizhi.hangul] ?? 1;

  const daewunStartAge = calcDaewunStartAge(
    birthYear, birthMonth, birthDay, birthHour, birthMinute,
    sajuMonth, isForward
  );
  const firstStart = Math.round(daewunStartAge);

  const cycles: DaewunCycle[] = [];

  for (let i = 1; i <= 10; i++) {
    const id = ((monthPillar.id + dir * i) % 60 + 60) % 60;
    const pillar = getPillarById(id);
    if (!pillar) continue;

    const startAge = firstStart + (i - 1) * 10;
    const endAge   = startAge + 9;
    const startYear = birthYear + startAge;
    const endYear   = birthYear + endAge;
    const isCurrent = currentYear >= startYear && currentYear <= endYear;

    const stemEl: FiveElement   = ELEMENT_MAP[pillar.tiangan.element] ?? "Wood";
    const pillarYY: YinYang     = pillar.yinYang === "음" ? "Yin" : "Yang";
    const element = stemEl;

    const stemShishen: ShishenInfo   = calcShishen(dayEl, dayYY, stemEl, pillarYY);
    const branchShishen: ShishenInfo = calcShishenFromBranch(dayEl, dayYY, pillar.dizhi.hangul);
    const twelveStar: TwelveStarType = getTwelveStar(dayStemKorean, pillar.dizhi.hangul);
    const isGongmang = gongmangSet.has(pillar.dizhi.hangul);
    const relations = calcNatalRelations(pillar.tiangan.hangul, pillar.dizhi.hangul, natalPillars);

    cycles.push({
      startAge,
      endAge,
      startYear,
      endYear,
      name: pillar.combined.hangul,
      chinese: pillar.combined.hanja,
      stem: makeStemBranch(pillar, true),
      branch: makeStemBranch(pillar, false),
      interpretation: DAEWUN_INTERP[element] ?? "",
      isCurrent,
      stemShishen,
      branchShishen,
      twelveStar,
      isGongmang,
      relations,
    });
  }

  return cycles;
}

const SEWUN_INTERP: Record<FiveElement, string> = {
  Wood:  "목(木) 세운으로 새로운 출발과 성장의 에너지가 강한 해입니다. 시작과 배움에 집중하세요.",
  Fire:  "화(火) 세운으로 열정과 활동이 증폭되는 해입니다. 대외적 활동과 자기 표현에 유리합니다.",
  Earth: "토(土) 세운으로 안정과 신뢰를 쌓는 해입니다. 내실을 다지고 기반을 정비하세요.",
  Metal: "금(金) 세운으로 결단력과 정리의 힘이 강해지는 해입니다. 불필요한 것을 쳐내고 실속을 챙기세요.",
  Water: "수(水) 세운으로 유연함과 직관의 해입니다. 감정 흐름에 주의하며 적응력을 발휘하세요.",
};

const WOLUN_INTERP: Record<FiveElement, string> = {
  Wood:  "목(木) 월운으로 새로운 계획과 시작에 활력이 넘칩니다. 추진력을 살려 도전하세요.",
  Fire:  "화(火) 월운으로 열정과 표현력이 강해지는 달입니다. 사교와 발표에 유리합니다.",
  Earth: "토(土) 월운으로 꼼꼼하고 실속 있는 달입니다. 기반을 다지고 신중하게 움직이세요.",
  Metal: "금(金) 월운으로 결단과 정리의 에너지가 강합니다. 불필요한 것을 정리하고 집중하세요.",
  Water: "수(水) 월운으로 직관과 유연함이 빛나는 달입니다. 감정과 인간관계에 세심하게 주의하세요.",
};

const ILUN_INTERP: Record<FiveElement, string> = {
  Wood:  "목(木) 일운으로 창의적 활동과 새로운 만남에 좋은 날입니다.",
  Fire:  "화(火) 일운으로 적극적 표현과 소통이 빛나는 날입니다.",
  Earth: "토(土) 일운으로 안정적이고 차분하게 일을 처리하기 좋은 날입니다.",
  Metal: "금(金) 일운으로 결단과 마무리에 적합한 날입니다.",
  Water: "수(水) 일운으로 직관을 믿고 유연하게 대처하면 좋은 날입니다.",
};

function makeStemBranchFromGapja(hangul: string): StemBranchDetail & { branchDetail: StemBranchDetail } | null {
  const pillar = getPillarByHangul(hangul);
  if (!pillar) return null;
  const yinYang: YinYang = pillar.yinYang === "음" ? "Yin" : "Yang";
  return {
    korean: pillar.tiangan.hangul,
    chinese: pillar.tiangan.hanja,
    element: ELEMENT_MAP[pillar.tiangan.element] ?? "Wood",
    yinYang,
    branchDetail: {
      korean: pillar.dizhi.hangul,
      chinese: pillar.dizhi.hanja,
      element: ELEMENT_MAP[pillar.dizhi.element] ?? "Water",
      yinYang: yinYang === "Yin" ? "Yang" : "Yin",
      animal: pillar.dizhi.animal,
    },
  };
}

// 이번 달 포함 앞뒤 2개월 = 총 5개월
export function buildWolunList(
  currentYear: number,
  currentMonth: number,
  dayEl: FiveElement,
  dayYY: YinYang,
  natalPillars: NatalPillar[]
): WolunCycle[] {
  const result: WolunCycle[] = [];
  for (let offset = -2; offset <= 2; offset++) {
    let y = currentYear;
    let m = currentMonth + offset;
    if (m < 1) { m += 12; y -= 1; }
    if (m > 12) { m -= 12; y += 1; }

    const g = getGapja(y, m, 15);
    const parsed = makeStemBranchFromGapja(g.monthPillar);
    if (!parsed) continue;

    const stemEl = parsed.element;
    const personalInterp = buildPersonalInterp(dayEl, dayYY, stemEl, parsed.yinYang, parsed.branchDetail.korean, "월운");
    const relations = calcNatalRelations(parsed.korean, parsed.branchDetail.korean, natalPillars);
    result.push({
      year: y,
      month: m,
      name: g.monthPillar,
      chinese: g.monthPillarHanja,
      stem: { korean: parsed.korean, chinese: parsed.chinese, element: parsed.element, yinYang: parsed.yinYang },
      branch: parsed.branchDetail,
      interpretation: WOLUN_INTERP[stemEl] ?? "",
      personalInterp,
      isCurrent: offset === 0,
      relations,
    });
  }
  return result;
}

// 오늘 포함 전후 3일 = 총 7일
export function buildIlunList(
  currentYear: number,
  currentMonth: number,
  currentDay: number,
  dayEl: FiveElement,
  dayYY: YinYang,
  natalPillars: NatalPillar[]
): IlunCycle[] {
  const result: IlunCycle[] = [];
  const base = new Date(currentYear, currentMonth - 1, currentDay);
  for (let offset = -3; offset <= 3; offset++) {
    const d = new Date(base);
    d.setDate(base.getDate() + offset);
    const y = d.getFullYear();
    const m = d.getMonth() + 1;
    const day = d.getDate();

    const g = getGapja(y, m, day);
    const parsed = makeStemBranchFromGapja(g.dayPillar);
    if (!parsed) continue;

    const stemEl = parsed.element;
    const personalInterp = buildPersonalInterp(dayEl, dayYY, stemEl, parsed.yinYang, parsed.branchDetail.korean, "일운");
    const relations = calcNatalRelations(parsed.korean, parsed.branchDetail.korean, natalPillars);
    const dateStr = `${y}-${String(m).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    result.push({
      date: dateStr,
      name: g.dayPillar,
      chinese: g.dayPillarHanja,
      stem: { korean: parsed.korean, chinese: parsed.chinese, element: parsed.element, yinYang: parsed.yinYang },
      branch: parsed.branchDetail,
      interpretation: ILUN_INTERP[stemEl] ?? "",
      personalInterp,
      isCurrent: offset === 0,
      relations,
    });
  }
  return result;
}

export function buildSewunList(currentYear: number, natalPillars: NatalPillar[]): SewunCycle[] {
  const years = [currentYear - 1, currentYear, currentYear + 1, currentYear + 2, currentYear + 3];
  const result: SewunCycle[] = [];

  for (const y of years) {
    const g = getGapja(y, 3, 1);
    const pillar = getPillarByHangul(g.yearPillar);
    if (!pillar) continue;

    const element = ELEMENT_MAP[pillar.tiangan.element] ?? "Wood";
    const relations = calcNatalRelations(pillar.tiangan.hangul, pillar.dizhi.hangul, natalPillars);

    result.push({
      year: y,
      name: pillar.combined.hangul,
      chinese: pillar.combined.hanja,
      stem: makeStemBranch(pillar, true),
      branch: {
        korean: pillar.dizhi.hangul,
        chinese: pillar.dizhi.hanja,
        element: ELEMENT_MAP[pillar.dizhi.element] ?? "Water",
        yinYang: (pillar.yinYang === "음" ? "Yang" : "Yin") as YinYang,
        animal: pillar.dizhi.animal ?? "",
      },
      interpretation: SEWUN_INTERP[element as FiveElement] ?? "",
      isCurrent: y === currentYear,
      relations,
    });
  }

  return result;
}