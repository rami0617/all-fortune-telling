import type { FiveElement, YinYang, ShishenType, ShishenInfo, TwelveStarType, PillarRelationResult, PillarRelations } from "../../types/fortune";

// 오행 관계
const GENERATES: Record<FiveElement, FiveElement> = {
  Wood: "Fire", Fire: "Earth", Earth: "Metal", Metal: "Water", Water: "Wood",
};
const GENERATED_BY: Record<FiveElement, FiveElement> = {
  Wood: "Water", Fire: "Wood", Earth: "Fire", Metal: "Earth", Water: "Metal",
};
const OVERCOMES: Record<FiveElement, FiveElement> = {
  Wood: "Earth", Fire: "Metal", Earth: "Water", Metal: "Wood", Water: "Fire",
};
const OVERCOME_BY: Record<FiveElement, FiveElement> = {
  Wood: "Metal", Fire: "Water", Earth: "Wood", Metal: "Fire", Water: "Earth",
};

type Relation = "same" | "output" | "input" | "sword" | "shield";

function getInteraction(dayEl: FiveElement, targetEl: FiveElement): Relation {
  if (dayEl === targetEl)              return "same";
  if (GENERATES[dayEl] === targetEl)  return "output";
  if (GENERATED_BY[dayEl] === targetEl) return "input";
  if (OVERCOMES[dayEl] === targetEl)  return "sword";
  if (OVERCOME_BY[dayEl] === targetEl) return "shield";
  return "same";
}

// 십신 이름 매핑
const SHISHEN_MAP: Record<Relation, { same: ShishenType; diff: ShishenType }> = {
  same:   { same: "비견", diff: "겁재" },
  output: { same: "식신", diff: "상관" },
  sword:  { same: "편재", diff: "정재" },
  shield: { same: "편관", diff: "정관" },
  input:  { same: "편인", diff: "정인" },
};

const SHISHEN_DETAIL: Record<ShishenType, { korean: string; category: ShishenInfo["category"]; meaning: string }> = {
  비견: { korean: "비견(比肩)", category: "비겁", meaning: "나와 같은 기운. 독립심·자존심·경쟁심을 뜻합니다." },
  겁재: { korean: "겁재(劫財)", category: "비겁", meaning: "나와 다른 음양의 같은 오행. 추진력·의리·욕심을 뜻합니다." },
  식신: { korean: "식신(食神)", category: "식상", meaning: "내가 낳는 기운. 표현력·재능·여유로운 복록을 뜻합니다." },
  상관: { korean: "상관(傷官)", category: "식상", meaning: "내가 낳는 다른 음양. 창의력·반항심·예술성을 뜻합니다." },
  편재: { korean: "편재(偏財)", category: "재성", meaning: "내가 극하는 기운. 재물·사업 기회·이성(남자 기준 여자)을 뜻합니다." },
  정재: { korean: "정재(正財)", category: "재성", meaning: "내가 극하는 다른 음양. 정당한 재물·성실함·안정적 수입을 뜻합니다." },
  편관: { korean: "편관(偏官)", category: "관성", meaning: "나를 극하는 기운. 권위·압박·도전·직업운을 뜻합니다." },
  정관: { korean: "정관(正官)", category: "관성", meaning: "나를 극하는 다른 음양. 명예·책임감·안정된 지위를 뜻합니다." },
  편인: { korean: "편인(偏印)", category: "인성", meaning: "나를 낳아주는 기운. 학문·직관·영적 통찰력을 뜻합니다." },
  정인: { korean: "정인(正印)", category: "인성", meaning: "나를 낳아주는 다른 음양. 학습력·부모 덕·안정적 지원을 뜻합니다." },
};

export function calcShishen(
  dayEl: FiveElement,
  dayYY: YinYang,
  targetEl: FiveElement,
  targetYY: YinYang
): ShishenInfo {
  const relation = getInteraction(dayEl, targetEl);
  const sameYY = dayYY === targetYY;
  const type = SHISHEN_MAP[relation][sameYY ? "same" : "diff"];
  return { type, ...SHISHEN_DETAIL[type] };
}

// ─────────────────────────────────────────
// 지장간(地藏干) 정기(正氣) 테이블
// 각 지지에 숨어있는 천간 중 가장 강한 기운(정기)
// ─────────────────────────────────────────
const JIJANGGAN: Record<string, { stems: string[]; jeonggi: string }> = {
  자: { stems: ["임", "계"],         jeonggi: "계" },
  축: { stems: ["계", "신", "기"],   jeonggi: "기" },
  인: { stems: ["무", "병", "갑"],   jeonggi: "갑" },
  묘: { stems: ["갑", "을"],         jeonggi: "을" },
  진: { stems: ["을", "계", "무"],   jeonggi: "무" },
  사: { stems: ["무", "경", "병"],   jeonggi: "병" },
  오: { stems: ["병", "기", "정"],   jeonggi: "정" },
  미: { stems: ["정", "을", "기"],   jeonggi: "기" },
  신: { stems: ["무", "임", "경"],   jeonggi: "경" },
  유: { stems: ["경", "신"],         jeonggi: "신" },
  술: { stems: ["신", "정", "무"],   jeonggi: "무" },
  해: { stems: ["무", "갑", "임"],   jeonggi: "임" },
};

// 천간 → 오행/음양
const STEM_ELEMENT: Record<string, FiveElement> = {
  갑: "Wood", 을: "Wood", 병: "Fire", 정: "Fire", 무: "Earth",
  기: "Earth", 경: "Metal", 신: "Metal", 임: "Water", 계: "Water",
};
const STEM_YINYANG: Record<string, YinYang> = {
  갑: "Yang", 을: "Yin", 병: "Yang", 정: "Yin", 무: "Yang",
  기: "Yin",  경: "Yang", 신: "Yin",  임: "Yang", 계: "Yin",
};

/** 지지의 정기(正氣) 천간을 기준으로 십신 계산 */
export function calcShishenFromBranch(
  dayEl: FiveElement,
  dayYY: YinYang,
  branchKorean: string
): ShishenInfo {
  const jeonggi = JIJANGGAN[branchKorean]?.jeonggi;
  if (!jeonggi) return calcShishen(dayEl, dayYY, "Fire", dayYY); // fallback
  return calcShishen(dayEl, dayYY, STEM_ELEMENT[jeonggi] ?? "Fire", STEM_YINYANG[jeonggi] ?? "Yang");
}

/** 지지의 지장간(여기·중기·정기) 목록 반환 */
export function getHiddenStems(branchKorean: string): string[] {
  return JIJANGGAN[branchKorean]?.stems ?? [];
}

// ─────────────────────────────────────────
// 12운성(十二運星) 계산
// ─────────────────────────────────────────
const TWELVE_STAR_NAMES: TwelveStarType[] = [
  "장생", "목욕", "관대", "건록", "제왕", "쇠", "병", "사", "묘", "절", "태", "양"
];

const DIZHI_ORDER = ["자", "축", "인", "묘", "진", "사", "오", "미", "신", "유", "술", "해"];

// 양간 장생 지지 (순행 시작점)
const YANG_CHANGSAENG: Record<string, string> = {
  갑: "해", 병: "인", 무: "인", 경: "사", 임: "신",
};
// 음간 장생 지지 (역행 시작점)
const YIN_CHANGSAENG: Record<string, string> = {
  을: "오", 정: "유", 기: "유", 신: "자", 계: "묘",
};

export function getTwelveStar(dayStemKorean: string, branchKorean: string): TwelveStarType {
  const isYang = ["갑", "병", "무", "경", "임"].includes(dayStemKorean);
  const startBranch = isYang
    ? YANG_CHANGSAENG[dayStemKorean]
    : YIN_CHANGSAENG[dayStemKorean];
  if (!startBranch) return "장생";

  const startIdx  = DIZHI_ORDER.indexOf(startBranch);
  const branchIdx = DIZHI_ORDER.indexOf(branchKorean);
  const offset = isYang
    ? (branchIdx - startIdx + 12) % 12
    : (startIdx  - branchIdx + 12) % 12;

  return TWELVE_STAR_NAMES[offset];
}

// ─────────────────────────────────────────
// 공망(空亡) 계산
// ─────────────────────────────────────────
const STEMS_ORDER  = ["갑", "을", "병", "정", "무", "기", "경", "신", "임", "계"];

/** 일주(일간+일지)로부터 공망 두 지지를 반환 */
export function getGongmang(dayStemKorean: string, dayBranchKorean: string): [string, string] {
  const si = STEMS_ORDER.indexOf(dayStemKorean);
  const bi = DIZHI_ORDER.indexOf(dayBranchKorean);
  const startBranchIdx = (bi - si + 60) % 12;
  return [
    DIZHI_ORDER[(startBranchIdx + 10) % 12],
    DIZHI_ORDER[(startBranchIdx + 11) % 12],
  ];
}

// ─────────────────────────────────────────
// 개인 사주 기반 운세 해석 (월운/일운용)
// ─────────────────────────────────────────

// 천간 십신별 × 월운/일운 맥락 해석
const SHISHEN_WOL_INTERP: Record<ShishenType, string> = {
  비견: "비슷한 기운이 들어오는 달로, 독립심과 자존심이 강해집니다. 동업·협력보다는 자기 주도로 움직이세요.",
  겁재: "경쟁 기운이 강해지는 달입니다. 재물 지출에 주의하고, 충동적 결정을 삼가세요.",
  식신: "재능과 표현력이 빛나는 달입니다. 창작·발표·음식·여행 등 즐거운 활동에 유리합니다.",
  상관: "아이디어가 넘치지만 말과 행동이 과해질 수 있습니다. 직장·상사와의 관계에서 신중하게 처신하세요.",
  편재: "뜻밖의 재물 기회나 이성 인연이 생기는 달입니다. 적극적으로 움직이되 투기는 조심하세요.",
  정재: "성실하게 노력한 만큼 안정적인 수입과 결실이 따라오는 달입니다. 계획적 재무 관리가 이롭습니다.",
  편관: "압박과 도전이 많아지는 달입니다. 건강·구설에 유의하고 버티는 힘을 기르세요.",
  정관: "책임과 명예가 따르는 달입니다. 공적인 업무·승진·자격 시험에 유리합니다.",
  편인: "직관과 아이디어가 뛰어난 달입니다. 학문·영적 탐구·독학에 집중하세요. 계획이 중단될 수 있으니 마무리에 신경 쓰세요.",
  정인: "귀인의 도움과 학습 운이 강한 달입니다. 자격증·시험·교육 관련 활동에 최적입니다.",
};

const SHISHEN_IL_INTERP: Record<ShishenType, string> = {
  비견: "나와 비슷한 기운의 날. 자기 주도적으로 움직이고 고집보다 유연함을 챙기세요.",
  겁재: "에너지가 넘치지만 충동적 지출·결정에 주의. 경쟁 상황에서 냉정함을 유지하세요.",
  식신: "여유롭고 즐거운 날. 창작·외식·취미 활동에 잘 맞습니다.",
  상관: "말이 앞서기 쉬운 날. 독창적 발상은 좋지만 윗사람과의 충돌에 주의하세요.",
  편재: "활동적이고 재물 흐름이 좋은 날. 협상·거래·이성 만남에 유리합니다.",
  정재: "착실하고 성실한 결과가 나오는 날. 꼼꼼하게 처리해야 할 일을 마무리하세요.",
  편관: "긴장과 압박이 생기는 날. 무리하지 말고 건강과 안전에 신경 쓰세요.",
  정관: "원칙과 질서가 중요한 날. 공식적인 업무·약속·계약에 적합합니다.",
  편인: "직관이 예리한 날. 배움·분석·혼자 집중하는 작업에 좋습니다. 끝맺음에 주의하세요.",
  정인: "도움받고 배우는 날. 공부·상담·멘토와의 만남에 좋은 에너지입니다.",
};

// ─────────────────────────────────────────
// 합충형파해(合沖刑破害) 관계 계산
// ─────────────────────────────────────────

// 천간합: 갑기합(土), 을경합(金), 병신합(水), 정임합(木), 무계합(火)
const STEM_COMBINES: Record<string, { detail: string }> = {
  "갑기": { detail: "土로 화합" }, "기갑": { detail: "土로 화합" },
  "을경": { detail: "金으로 화합" }, "경을": { detail: "金으로 화합" },
  "병신": { detail: "水로 화합" }, "신병": { detail: "水로 화합" },
  "정임": { detail: "木으로 화합" }, "임정": { detail: "木으로 화합" },
  "무계": { detail: "火로 화합" }, "계무": { detail: "火로 화합" },
};

// 천간충: 갑경, 을신, 병임, 정계, 무갑(X — 무갑은 충 아님), 실제 6충
const STEM_CLASHES: Set<string> = new Set([
  "갑경", "경갑", "을신", "신을", "병임", "임병", "정계", "계정",
]);

// 지지합(6합): 자축합(土), 인해합(木), 묘술합(火), 진유합(金), 사신합(水), 오미합(火/土)
const BRANCH_COMBINES_6: Record<string, { detail: string }> = {
  "자축": { detail: "土로 화합" }, "축자": { detail: "土로 화합" },
  "인해": { detail: "木으로 화합" }, "해인": { detail: "木으로 화합" },
  "묘술": { detail: "火로 화합" }, "술묘": { detail: "火로 화합" },
  "진유": { detail: "金으로 화합" }, "유진": { detail: "金으로 화합" },
  "사신": { detail: "水로 화합" }, "신사": { detail: "水로 화합" },
  "오미": { detail: "火·土로 화합" }, "미오": { detail: "火·土로 화합" },
};

// 반합(半合): 삼합의 두 글자 조합
const BRANCH_HALF_COMPOSES: Record<string, { detail: string }> = {
  "인오": { detail: "火 반합" }, "오인": { detail: "火 반합" },
  "오술": { detail: "火 반합" }, "술오": { detail: "火 반합" },
  "인술": { detail: "火 반합" }, "술인": { detail: "火 반합" },
  "사유": { detail: "金 반합" }, "유사": { detail: "金 반합" },
  "유축": { detail: "金 반합" }, "축유": { detail: "金 반합" },
  "사축": { detail: "金 반합" }, "축사": { detail: "金 반합" },
  "신자": { detail: "水 반합" }, "자신": { detail: "水 반합" },
  "자진": { detail: "水 반합" }, "진자": { detail: "水 반합" },
  "신진": { detail: "水 반합" }, "진신": { detail: "水 반합" },
  "해묘": { detail: "木 반합" }, "묘해": { detail: "木 반합" },
  "묘미": { detail: "木 반합" }, "미묘": { detail: "木 반합" },
  "해미": { detail: "木 반합" }, "미해": { detail: "木 반합" },
};

// 지지충(6충)
const BRANCH_CLASHES: Set<string> = new Set([
  "자오", "오자", "축미", "미축", "인신", "신인",
  "묘유", "유묘", "진술", "술진", "사해", "해사",
]);

// 지지파(破)
const BRANCH_BREAKS: Set<string> = new Set([
  "자유", "유자", "오묘", "묘오", "인해", "해인",
  "사신", "신사", "진축", "축진", "술미", "미술",
]);

// 지지해(害/穿)
const BRANCH_HARMS: Set<string> = new Set([
  "자미", "미자", "축오", "오축", "인사", "사인",
  "묘진", "진묘", "신해", "해신", "유술", "술유",
]);

// 원진(怨嗔)
const BRANCH_WONJIN: Set<string> = new Set([
  "자미", "미자", "축오", "오축", "인유", "유인",
  "묘신", "신묘", "진해", "해진", "사술", "술사",
]);

// 귀문관살(鬼門關殺)
const BRANCH_GWIMUN: Set<string> = new Set([
  "자유", "유자", "축오", "오축", "인미", "미인",
  "묘신", "신묘", "진해", "해진", "사술", "술사",
]);

// 지지형(刑): 방향성 있음 (앞이 뒤를 형함)
const BRANCH_PUNISHMENTS: Record<string, string> = {
  "인사": "寅이 巳를 형", "사신": "巳가 申을 형", "신인": "申이 寅을 형", // 삼형
  "축술": "丑이 戌을 형", "술미": "戌이 未를 형", "미축": "未가 丑을 형", // 삼형
  "자묘": "子가 卯를 형", "묘자": "卯가 子를 형", // 자형
};

// 자형(自刑)
const BRANCH_SELF_PUNISHMENTS: Set<string> = new Set(["진", "오", "유", "해"]);

function pairKey(a: string, b: string): string {
  return `${a}${b}`;
}

export function getStemRelations(stem1: string, stem2: string): import("../../types/fortune").PillarRelationResult[] {
  const results: import("../../types/fortune").PillarRelationResult[] = [];
  const key = pairKey(stem1, stem2);
  const keyRev = pairKey(stem2, stem1);

  const combine = STEM_COMBINES[key] ?? STEM_COMBINES[keyRev];
  if (combine) results.push({ type: "천간합", detail: combine.detail });

  if (STEM_CLASHES.has(key) || STEM_CLASHES.has(keyRev)) {
    results.push({ type: "천간충", detail: null });
  }

  return results;
}

export function getBranchRelations(branch1: string, branch2: string): import("../../types/fortune").PillarRelationResult[] {
  const results: import("../../types/fortune").PillarRelationResult[] = [];
  const key = pairKey(branch1, branch2);
  const keyRev = pairKey(branch2, branch1);

  const combine = BRANCH_COMBINES_6[key] ?? BRANCH_COMBINES_6[keyRev];
  if (combine) results.push({ type: "지지합", detail: combine.detail });

  const half = BRANCH_HALF_COMPOSES[key] ?? BRANCH_HALF_COMPOSES[keyRev];
  if (half) results.push({ type: "반합", detail: half.detail });

  if (BRANCH_CLASHES.has(key) || BRANCH_CLASHES.has(keyRev)) {
    results.push({ type: "지지충", detail: null });
  }
  if (BRANCH_BREAKS.has(key) || BRANCH_BREAKS.has(keyRev)) {
    results.push({ type: "파", detail: null });
  }
  if (BRANCH_HARMS.has(key) || BRANCH_HARMS.has(keyRev)) {
    results.push({ type: "해", detail: null });
  }

  // 형 (방향성)
  const punish = BRANCH_PUNISHMENTS[key] ?? BRANCH_PUNISHMENTS[keyRev];
  if (punish) results.push({ type: "형", detail: punish });

  // 자형
  if (branch1 === branch2 && BRANCH_SELF_PUNISHMENTS.has(branch1)) {
    results.push({ type: "형", detail: "자형" });
  }

  if (BRANCH_WONJIN.has(key) || BRANCH_WONJIN.has(keyRev)) {
    results.push({ type: "원진", detail: null });
  }
  if (BRANCH_GWIMUN.has(key) || BRANCH_GWIMUN.has(keyRev)) {
    results.push({ type: "귀문", detail: null });
  }

  return results;
}

/**
 * 두 간지(천간+지지) 사이의 합충형파해 전체 관계 반환.
 * stem1/branch1: 운의 천간/지지
 * stem2/branch2: 원국 사주 천간/지지
 */
export function analyzePillarRelations(
  stem1: string, branch1: string,
  stem2: string, branch2: string,
): PillarRelations {
  return {
    stem: getStemRelations(stem1, stem2),
    branch: getBranchRelations(branch1, branch2),
  };
}

/**
 * 일간 기준으로 해당 운 천간의 십신을 구하고,
 * 천간 십신 + 지지 정기 십신을 조합한 개인화 해석을 반환합니다.
 */
export function buildPersonalInterp(
  dayEl: FiveElement,
  dayYY: YinYang,
  stemEl: FiveElement,
  stemYY: YinYang,
  branchKorean: string,
  mode: "월운" | "일운"
): string {
  const stemShishen = calcShishen(dayEl, dayYY, stemEl, stemYY);
  const branchShishen = calcShishenFromBranch(dayEl, dayYY, branchKorean);
  const interpMap = mode === "월운" ? SHISHEN_WOL_INTERP : SHISHEN_IL_INTERP;

  const stemLine = `[천간 ${stemShishen.type}] ${interpMap[stemShishen.type]}`;
  const branchLine = `[지지 ${branchShishen.type}] ${interpMap[branchShishen.type]}`;
  return `${stemLine}\n${branchLine}`;
}