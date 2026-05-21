import type { MbtiType, ZodiacSign, BloodType, PersonalitySynthesis, RelationshipTips } from "../../types/fortune";

// 오행별 대표 성격 키워드
const ELEMENT_KEYWORDS: Record<string, string[]> = {
  Wood:  ["성장 지향적", "창의적", "끈기 있는"],
  Fire:  ["열정적", "표현력 강한", "리더십 있는"],
  Earth: ["안정적", "신뢰할 수 있는", "현실적"],
  Metal: ["결단력 있는", "규율적", "정의로운"],
  Water: ["지혜로운", "유연한", "직관적"],
};

// MBTI 계열별 관계 특성 (외향/내향, 사고/감정)
const MBTI_BEST_MATCHES: Record<string, Array<{ mbti: MbtiType; zodiac: ZodiacSign; reason: string }>> = {
  INFJ: [{ mbti: "ENFP", zodiac: "Libra", reason: "ENFP의 활기가 INFJ의 내면을 열어주고 서로 깊이 공명합니다." },
         { mbti: "ENTP", zodiac: "Gemini", reason: "지적 자극과 철학적 대화로 함께 성장하는 조합입니다." }],
  INTJ: [{ mbti: "ENFP", zodiac: "Sagittarius", reason: "이상과 전략이 결합해 서로의 부족함을 채우는 강력한 파트너입니다." },
         { mbti: "ENTP", zodiac: "Aquarius", reason: "논리적 토론과 혁신적 아이디어로 서로를 자극합니다." }],
  INFP: [{ mbti: "ENFJ", zodiac: "Cancer", reason: "ENFJ의 따뜻한 리더십이 INFP의 이상을 현실로 이끌어줍니다." },
         { mbti: "ENTJ", zodiac: "Leo", reason: "ENTJ의 추진력이 INFP에게 방향성을 제공합니다." }],
  INTP: [{ mbti: "ENTJ", zodiac: "Capricorn", reason: "INTP의 아이디어를 ENTJ가 현실화하는 완벽한 팀입니다." },
         { mbti: "ENFJ", zodiac: "Libra", reason: "논리와 감성의 균형으로 서로를 보완합니다." }],
  ISFJ: [{ mbti: "ESTP", zodiac: "Aries", reason: "ESTP의 에너지가 ISFJ에게 새로운 활력을 줍니다." },
         { mbti: "ESFP", zodiac: "Taurus", reason: "따뜻함과 현실감으로 안정적인 관계를 이룹니다." }],
  ISTJ: [{ mbti: "ESTP", zodiac: "Scorpio", reason: "ESTP의 현장 감각이 ISTJ의 체계와 시너지를 냅니다." },
         { mbti: "ESFJ", zodiac: "Virgo", reason: "공동의 가치와 책임감으로 든든한 관계를 만듭니다." }],
  ISFP: [{ mbti: "ENFJ", zodiac: "Pisces", reason: "ENFJ의 따뜻함이 ISFP의 예술적 감성을 꽃피웁니다." },
         { mbti: "ESFJ", zodiac: "Cancer", reason: "서로의 감성을 이해하며 조화를 이룹니다." }],
  ISTP: [{ mbti: "ESTJ", zodiac: "Capricorn", reason: "실용적인 두 사람이 목표를 향해 효율적으로 협력합니다." },
         { mbti: "ESFJ", zodiac: "Taurus", reason: "ESFJ의 따뜻함이 ISTP의 냉철함을 보완합니다." }],
  ENFJ: [{ mbti: "INFP", zodiac: "Pisces", reason: "INFP의 깊은 감수성이 ENFJ의 비전에 영혼을 불어넣습니다." },
         { mbti: "INTP", zodiac: "Aquarius", reason: "논리와 감성이 만나 서로를 성장시키는 관계입니다." }],
  ENTJ: [{ mbti: "INTP", zodiac: "Virgo", reason: "INTP의 분석력이 ENTJ의 전략적 실행에 날개를 답니다." },
         { mbti: "INFP", zodiac: "Cancer", reason: "INFP의 가치관이 ENTJ에게 인간적 따뜻함을 줍니다." }],
  ENFP: [{ mbti: "INTJ", zodiac: "Capricorn", reason: "INTJ의 전략적 사고가 ENFP의 아이디어를 현실로 만듭니다." },
         { mbti: "INFJ", zodiac: "Scorpio", reason: "두 직관형이 만나 깊고 의미 있는 세계를 구축합니다." }],
  ENTP: [{ mbti: "INTJ", zodiac: "Aquarius", reason: "혁신적인 두 사람이 서로의 논리를 날카롭게 벼려줍니다." },
         { mbti: "INFJ", zodiac: "Libra", reason: "이상과 논리가 결합된 깊은 지적 교감을 나눕니다." }],
  ESFJ: [{ mbti: "ISFP", zodiac: "Taurus", reason: "서로의 감성과 현실감각이 따뜻한 가정을 만들어냅니다." },
         { mbti: "ISTP", zodiac: "Virgo", reason: "ESFJ의 배려가 ISTP에게 안정적인 기반이 됩니다." }],
  ESTJ: [{ mbti: "ISTP", zodiac: "Scorpio", reason: "실용성과 분석력이 결합해 강력한 시너지를 냅니다." },
         { mbti: "ISFP", zodiac: "Pisces", reason: "서로 다른 매력으로 균형을 이루는 보완적 관계입니다." }],
  ESFP: [{ mbti: "ISFJ", zodiac: "Cancer", reason: "ISFJ의 세심함이 ESFP의 활기에 안정을 더합니다." },
         { mbti: "ISTJ", zodiac: "Taurus", reason: "ISTJ의 체계가 ESFP의 즉흥성을 지탱해줍니다." }],
  ESTP: [{ mbti: "ISFJ", zodiac: "Virgo", reason: "ISFJ의 배려가 ESTP의 에너지를 따뜻하게 감쌉니다." },
         { mbti: "ISTJ", zodiac: "Capricorn", reason: "두 현실형이 실용적으로 협력하는 안정적인 관계입니다." }],
};

const MBTI_CHALLENGING: Record<string, Array<{ mbti: MbtiType; zodiac: ZodiacSign; reason: string }>> = {
  INFJ: [{ mbti: "ESTP", zodiac: "Aries", reason: "ESTP의 즉흥성이 INFJ의 깊은 계획성과 자주 충돌합니다." }],
  INTJ: [{ mbti: "ESFP", zodiac: "Leo", reason: "감각 중심의 ESFP와 직관 중심의 INTJ는 우선순위가 달라 마찰이 생깁니다." }],
  INFP: [{ mbti: "ESTJ", zodiac: "Capricorn", reason: "ESTJ의 규칙 중심적 태도가 INFP의 자유로운 성향과 충돌합니다." }],
  INTP: [{ mbti: "ESFJ", zodiac: "Cancer", reason: "감정 중심인 ESFJ와 논리 중심인 INTP 사이에 소통 장벽이 생깁니다." }],
  ISFJ: [{ mbti: "ENTP", zodiac: "Sagittarius", reason: "ENTP의 도전적 논쟁이 ISFJ의 안정 선호와 맞지 않습니다." }],
  ISTJ: [{ mbti: "ENFP", zodiac: "Gemini", reason: "ENFP의 변덕스러운 에너지가 ISTJ의 일관성 있는 방식과 충돌합니다." }],
  ISFP: [{ mbti: "ENTJ", zodiac: "Aries", reason: "ENTJ의 강압적 리더십이 ISFP의 자유로운 감성을 억누릅니다." }],
  ISTP: [{ mbti: "ENFJ", zodiac: "Libra", reason: "ENFJ의 감정 의존적 소통이 냉철한 ISTP를 불편하게 합니다." }],
  ENFJ: [{ mbti: "ISTP", zodiac: "Scorpio", reason: "ISTP의 감정 표현 부재가 ENFJ의 공감 욕구를 좌절시킵니다." }],
  ENTJ: [{ mbti: "ISFP", zodiac: "Pisces", reason: "ISFP의 유연한 즉흥성이 ENTJ의 계획과 자주 마찰을 빚습니다." }],
  ENFP: [{ mbti: "ISTJ", zodiac: "Virgo", reason: "ISTJ의 전통적 방식이 ENFP의 자유로운 사고를 제약합니다." }],
  ENTP: [{ mbti: "ISFJ", zodiac: "Cancer", reason: "ISFJ의 안정 추구와 ENTP의 변화 지향이 근본적으로 충돌합니다." }],
  ESFJ: [{ mbti: "INTP", zodiac: "Aquarius", reason: "INTP의 감정 무시가 ESFJ의 배려를 상처받게 만듭니다." }],
  ESTJ: [{ mbti: "INFP", zodiac: "Pisces", reason: "INFP의 유연한 이상주의가 ESTJ의 규율과 맞지 않습니다." }],
  ESFP: [{ mbti: "INTJ", zodiac: "Capricorn", reason: "INTJ의 냉철함이 ESFP의 감성적 활기를 억누릅니다." }],
  ESTP: [{ mbti: "INFJ", zodiac: "Virgo", reason: "INFJ의 깊은 내면 세계가 실용적인 ESTP에게 이해하기 어렵습니다." }],
};

export function buildSynthesis(
  mbtiType: MbtiType | null,
  zodiacSign: ZodiacSign,
  bloodType: BloodType | null,
  dayMasterElement: string
): PersonalitySynthesis {
  const elementKeywords = ELEMENT_KEYWORDS[dayMasterElement] ?? [];

  const mbtiTitle = mbtiType
    ? `${mbtiType} 기질의 `
    : "";

  return {
    title: `${mbtiTitle}${zodiacSign} 에너지를 지닌 인물`,
    summary: `사주 일간 ${dayMasterElement} 기운을 바탕으로, ${zodiacSign} 별자리의 특성${mbtiType ? `과 ${mbtiType}의 성격` : ""}이 융합된 독특한 인물입니다.${bloodType ? ` ${bloodType}형 특유의 성향도 더해져 풍부한 개성을 만들어냅니다.` : ""}`,
    keywords: [
      ...elementKeywords,
      ...(mbtiType ? [mbtiType] : []),
    ].slice(0, 5),
    manifestation: {
      outerPersonality: `${zodiacSign} 별자리${bloodType ? ` + ${bloodType}형` : ""}의 성향이 외부에 드러납니다.`,
      innerPersonality: `일간 ${dayMasterElement} 기운${mbtiType ? ` + ${mbtiType}의 내면` : ""}이 내적 동력이 됩니다.`,
    },
    synergyPoints: [
      `${dayMasterElement} 기운이 ${zodiacSign}의 특성을 강화합니다.`,
      mbtiType ? `${mbtiType}의 사고 방식이 사주 일간의 에너지와 조화를 이룹니다.` : "사주 기운이 별자리 특성을 자연스럽게 보완합니다.",
    ],
    conflictPoints: [
      `강한 ${dayMasterElement} 기운으로 인해 균형 잡힌 감정 조절이 필요합니다.`,
    ],
    growthAdvice: [
      `부족한 오행 에너지를 보완하는 활동과 색상을 활용하세요.`,
      `${zodiacSign}의 약점을 의식하며 보완하는 노력이 성장을 만듭니다.`,
      mbtiType ? `${mbtiType} 유형의 스트레스 해소법을 꾸준히 실천하세요.` : "자신의 직관을 믿고 꾸준히 성찰하는 시간을 가지세요.",
    ],
  };
}

export function buildRelationshipTips(mbtiType: MbtiType | null): RelationshipTips {
  const key = mbtiType ?? "INFJ";
  const best = MBTI_BEST_MATCHES[key] ?? [];
  const challenging = MBTI_CHALLENGING[key] ?? [];

  return {
    generalGuidelines: [
      "먼저 상대방의 말을 끝까지 경청하고, 판단보다 이해에 집중하세요.",
      "갈등이 생겼을 때 즉각 반응하기보다 잠시 감정을 정리한 뒤 대화하세요.",
      "자신의 에너지 유형(내향/외향)에 맞는 소통 방식으로 관계의 균형을 찾으세요.",
      "상대의 강점을 인정하고 표현하는 습관이 관계의 신뢰를 쌓습니다.",
    ],
    bestMatches: best,
    challengingMatches: challenging,
    detailedCompatibilities: [],
  };
}
