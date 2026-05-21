/**
 * types/fortune.ts
 * Core type definitions for the Fortune-UX project.
 * Merges traditional Saju (Four Pillars of Destiny) and psychological profiling (MBTI, Zodiac, Blood Type)
 * into a cohesive, defensively designed architecture.
 */

// ==========================================
// 1. Basic Commons & Saju Components
// ==========================================

export type FiveElement = 'Wood' | 'Fire' | 'Earth' | 'Metal' | 'Water';
export type YinYang = 'Yin' | 'Yang';

export interface StemBranchDetail {
  korean: string;       // e.g., "을", "해"
  chinese: string;      // e.g., "乙", "亥"
  element: FiveElement; // e.g., "Wood", "Water"
  yinYang: YinYang;     // e.g., "Yin", "Yang"
  animal?: string;      // Optional zodiac animal (for Earthly Branches), e.g., "돼지"
  description?: string; // Interpretation of this specific stem or branch
}

export interface Pillar {
  name: string;         // e.g., "을해"
  chinese: string;      // e.g., "乙亥"
  stem: StemBranchDetail;
  branch: StemBranchDetail;
  description?: string; // Interpretation of this pillar in its specific position
}

export interface FourPillars {
  year: Pillar;
  month: Pillar;
  day: Pillar;
  hour: Pillar | null;  // Nullable to support cases where the birth hour is unknown (Defensive Design)
}

export interface ElementEnergy {
  element: FiveElement;
  korean: string;       // "목" | "화" | "토" | "금" | "수"
  percentage: number;   // Percentage (0 - 100)
  score: number;        // Saju energy strength score (weighted, taking into account Day Master / Month Branch)
  description: string;  // Element-specific interpretation
}

// 합충형파해 관계 타입
export type RelationType =
  | '천간합' | '천간충'
  | '지지합' | '지지충' | '반합'
  | '형' | '파' | '해' | '원진' | '귀문';

export interface PillarRelationResult {
  type: RelationType;
  detail: string | null; // e.g., "土로 화합", "자형" 등
}

export interface PillarRelations {
  stem: PillarRelationResult[];
  branch: PillarRelationResult[];
}

export type ShishenType =
  | '비견' | '겁재'
  | '식신' | '상관'
  | '편재' | '정재'
  | '편관' | '정관'
  | '편인' | '정인';

export type TwelveStarType =
  | '장생' | '목욕' | '관대' | '건록' | '제왕'
  | '쇠'   | '병'   | '사'   | '묘'   | '절'
  | '태'   | '양';

export interface ShishenInfo {
  type: ShishenType;
  korean: string;     // e.g., "비견(比肩)"
  category: '비겁' | '식상' | '재성' | '관성' | '인성';
  meaning: string;    // 한 줄 의미
}

export interface PillarWithShishen extends Pillar {
  stemShishen: ShishenInfo;
  branchShishen: ShishenInfo;   // 지장간 정기(正氣) 기준
  twelveStar: TwelveStarType;   // 12운성
  hiddenStems: string[];        // 지장간 전체 (여기→중기→정기)
  isGongmang: boolean;          // 공망 해당 여부
}

export interface FourPillarsWithShishen {
  year: PillarWithShishen;
  month: PillarWithShishen;
  day: PillarWithShishen;             // 일주 본인: 일간은 비견으로 표시
  hour: PillarWithShishen | null;
}

export interface SajuSummary {
  energyDistribution: ElementEnergy[];
  dominantElement: FiveElement;
  dayMaster: StemBranchDetail; // 일간 (Day Stem) - represents the core self
  generalInterpretation: string;
}

export interface DaewunCycle {
  startAge: number;
  endAge: number;
  startYear: number;
  endYear: number;
  stem: StemBranchDetail;
  branch: StemBranchDetail;
  name: string;
  chinese: string;
  interpretation: string;
  isCurrent: boolean;
  stemShishen: ShishenInfo;
  branchShishen: ShishenInfo;
  twelveStar: TwelveStarType;
  isGongmang: boolean;
  relations: PillarRelations[];   // 원국 4주 각각과의 합충형파해
}

export interface SewunCycle {
  year: number;
  stem: StemBranchDetail;
  branch: StemBranchDetail;
  name: string;
  chinese: string;
  interpretation: string;
  isCurrent: boolean;
  relations: PillarRelations[];   // 원국 4주 각각과의 합충형파해
}

export interface WolunCycle {
  year: number;
  month: number;
  stem: StemBranchDetail;
  branch: StemBranchDetail;
  name: string;
  chinese: string;
  interpretation: string;
  personalInterp: string;
  isCurrent: boolean;
  relations: PillarRelations[];   // 원국 4주 각각과의 합충형파해
}

export interface IlunCycle {
  date: string;
  stem: StemBranchDetail;
  branch: StemBranchDetail;
  name: string;
  chinese: string;
  interpretation: string;
  personalInterp: string;
  isCurrent: boolean;
  relations: PillarRelations[];   // 원국 4주 각각과의 합충형파해
}

export interface SajuAnalysisResult {
  birthDateTime: {
    solar: string;
    lunar?: string;
    gender: 'Male' | 'Female';
    isHourKnown: boolean;
  };
  fourPillars: FourPillarsWithShishen;
  summary: SajuSummary;
  daewunList: DaewunCycle[];
  sewunList: SewunCycle[];
  wolunList: WolunCycle[];
  ilunList: IlunCycle[];
  gongmang: [string, string];  // 공망 두 지지 (일주 기준)
}

// ==========================================
// 2. Psychological & Mapping Components
// ==========================================

export type MbtiType =
  | 'INFJ' | 'INTJ' | 'INFP' | 'INTP'
  | 'ISFJ' | 'ISTJ' | 'ISFP' | 'ISTP'
  | 'ENFJ' | 'ENTJ' | 'ENFP' | 'ENTP'
  | 'ESFJ' | 'ESTJ' | 'ESFP' | 'ESTP';

export type ZodiacSign =
  | 'Aries' | 'Taurus' | 'Gemini' | 'Cancer'
  | 'Leo' | 'Virgo' | 'Libra' | 'Scorpio'
  | 'Sagittarius' | 'Capricorn' | 'Aquarius' | 'Pisces';

export type BloodType = 'A' | 'B' | 'O' | 'AB';

export type ZodiacElement = 'Fire' | 'Earth' | 'Air' | 'Water';

export interface ProfileDescription {
  overview: string;      // Detailed description paragraph
  strengths: string[];   // Key strengths list
  weaknesses: string[];  // Key weaknesses/challenges list
}

export interface MbtiProfile {
  type: MbtiType;
  title: string;           // e.g., "선의의 옹호자"
  englishTitle: string;    // e.g., "Advocate"
  keywords: string[];      // e.g., ["통찰력", "이타심", "계획성"]
  summary: string;         // Brief summary
  description: ProfileDescription;
  fallbackTraits?: string[]; // Fallback list if description fields are missing (Defensive Design)
}

export interface ZodiacProfile {
  sign: ZodiacSign;
  koreanName: string;      // e.g., "황소자리"
  element: ZodiacElement;  // Earth, Fire, Air, Water
  rulingPlanet: string;    // e.g., "금성 (Venus)"
  dateRange: string;       // e.g., "04-20 ~ 05-20"
  keywords: string[];      // e.g., ["현실적", "끈기", "평화"]
  summary: string;
  description: ProfileDescription;
  fallbackTraits?: string[]; // Fallback list if description fields are missing (Defensive Design)
}

export interface BloodTypeProfile {
  type: BloodType;
  keywords: string[];      // e.g., ["신중함", "배려심", "완벽주의"]
  summary: string;
  description: ProfileDescription;
  fallbackTraits?: string[]; // Fallback list if description fields are missing (Defensive Design)
}

// ==========================================
// 3. Personality Synthesis (융합 분석)
// ==========================================

export interface PersonalitySynthesis {
  title: string;                  // Unified profile title (e.g., "세심하고 평화로운 예술가형 옹호자")
  summary: string;                // Core multi-dimensional synthesis description
  keywords: string[];             // Consolidated key traits
  manifestation: {
    outerPersonality: string;     // External character (Zodiac + Blood Type + Saju expression)
    innerPersonality: string;     // Internal mental/ideal realm (MBTI + Saju Daymaster)
  };
  synergyPoints: string[];        // How traits align positively
  conflictPoints: string[];       // Inner conflicts
  growthAdvice: string[];         // Actionable tips for personal development
}

// ==========================================
// 4. Relationship & Compatibility Components
// ==========================================

export interface CompatibilityScores {
  overall: number;    // 0 to 100
  romance: number;    // 0 to 100
  friendship: number; // 0 to 100
  work: number;       // 0 to 100
}

export interface CompatibilityDetail {
  targetMbti: MbtiType;
  targetZodiac: ZodiacSign;
  targetBloodType: BloodType;
  relationType: 'BEST' | 'GOOD' | 'NORMAL' | 'CHALLENGING';
  scores: CompatibilityScores;
  summary: string;                // Overview of chemistry
  synergy: string;                // Areas of harmony
  cautions: string;               // Pitfalls and warning areas
  communicationTips: string[];    // Direct advice for talking/interacting
}

export interface RelationshipTips {
  generalGuidelines: string[];     // Guidelines for the user on how they handle relationships
  bestMatches: Array<{
    mbti: MbtiType;
    zodiac: ZodiacSign;
    reason: string;
  }>;
  challengingMatches: Array<{
    mbti: MbtiType;
    zodiac: ZodiacSign;
    reason: string;
  }>;
  detailedCompatibilities: CompatibilityDetail[]; // Interactive compatibility data
}

// ==========================================
// 5. Unified Root Result Payload (최종 출력)
// ==========================================

export interface FortuneResult {
  userId: string;
  saju: SajuAnalysisResult;
  psychology: {
    mbti: MbtiProfile;
    zodiac: ZodiacProfile;
    bloodType: BloodTypeProfile;
  };
  synthesis: PersonalitySynthesis;
  relationshipTips: RelationshipTips;
}

// ==========================================
// 6. User Inputs & Defensive Design Type
// ==========================================

export interface FortuneInput {
  birthDate: string;             // YYYY-MM-DD
  birthTime?: string;            // HH:MM (Optional, default is unknown / null)
  calendarType: 'solar' | 'lunar';
  gender: 'Male' | 'Female';
  mbti?: MbtiType;               // Optional for defensive fallback
  bloodType?: BloodType;         // Optional for defensive fallback
}
