import type { ZodiacProfile, ZodiacSign } from "../../types/fortune";

// [월, 일] 기준 별자리 판별 구간
const ZODIAC_DATES: Array<{ sign: ZodiacSign; endMonth: number; endDay: number }> = [
  { sign: "Capricorn",   endMonth: 1,  endDay: 19 },
  { sign: "Aquarius",    endMonth: 2,  endDay: 18 },
  { sign: "Pisces",      endMonth: 3,  endDay: 20 },
  { sign: "Aries",       endMonth: 4,  endDay: 19 },
  { sign: "Taurus",      endMonth: 5,  endDay: 20 },
  { sign: "Gemini",      endMonth: 6,  endDay: 20 },
  { sign: "Cancer",      endMonth: 7,  endDay: 22 },
  { sign: "Leo",         endMonth: 8,  endDay: 22 },
  { sign: "Virgo",       endMonth: 9,  endDay: 22 },
  { sign: "Libra",       endMonth: 10, endDay: 22 },
  { sign: "Scorpio",     endMonth: 11, endDay: 21 },
  { sign: "Sagittarius", endMonth: 12, endDay: 21 },
  { sign: "Capricorn",   endMonth: 12, endDay: 31 },
];

export function getZodiacSign(month: number, day: number): ZodiacSign {
  for (const { sign, endMonth, endDay } of ZODIAC_DATES) {
    if (month < endMonth || (month === endMonth && day <= endDay)) return sign;
  }
  return "Capricorn";
}

export const ZODIAC_TABLE: Record<ZodiacSign, ZodiacProfile> = {
  Aries: {
    sign: "Aries", koreanName: "양자리", element: "Fire", rulingPlanet: "화성 (Mars)",
    dateRange: "03-21 ~ 04-19",
    keywords: ["개척적", "대담한", "충동적", "열정적"],
    summary: "용감하고 직접적인 행동파로 새로운 시작을 두려워하지 않습니다.",
    description: {
      overview: "화성의 지배를 받는 첫 번째 별자리로, 강한 추진력과 개척 정신이 특징입니다.",
      strengths: ["강한 추진력과 결단력", "새로운 도전에 대한 용기", "직접적이고 솔직한 소통"],
      weaknesses: ["충동적 결정과 인내심 부족", "자기중심적 성향", "마무리보다 시작에 집중"],
    },
  },
  Taurus: {
    sign: "Taurus", koreanName: "황소자리", element: "Earth", rulingPlanet: "금성 (Venus)",
    dateRange: "04-20 ~ 05-20",
    keywords: ["현실적", "끈기 있는", "감각적", "안정 지향"],
    summary: "안정과 풍요를 추구하며 한 번 시작한 일은 끝까지 해내는 뚝심의 소유자입니다.",
    description: {
      overview: "금성의 지배를 받아 감각적인 아름다움과 물질적 안정을 중시합니다.",
      strengths: ["강한 인내력과 끈기", "실용적이고 현실적인 판단", "신뢰할 수 있는 안정감"],
      weaknesses: ["변화와 새로운 시도에 저항", "고집스럽고 완고한 면", "물질에 집착하는 경향"],
    },
  },
  Gemini: {
    sign: "Gemini", koreanName: "쌍둥이자리", element: "Air", rulingPlanet: "수성 (Mercury)",
    dateRange: "05-21 ~ 06-20",
    keywords: ["지적", "사교적", "다재다능", "호기심 많은"],
    summary: "빠른 두뇌와 다양한 관심사로 어디서나 대화의 중심이 되는 사람입니다.",
    description: {
      overview: "수성의 지배로 의사소통과 정보 수집에 뛰어난 능력을 발휘합니다.",
      strengths: ["뛰어난 언어 능력과 적응력", "다양한 분야의 지식과 호기심", "활발한 네트워킹 능력"],
      weaknesses: ["일관성과 깊이 부족", "변덕스럽고 우유부단한 면", "집중력 유지 어려움"],
    },
  },
  Cancer: {
    sign: "Cancer", koreanName: "게자리", element: "Water", rulingPlanet: "달 (Moon)",
    dateRange: "06-21 ~ 07-22",
    keywords: ["감성적", "보호적", "직관적", "가정 중심"],
    summary: "깊은 감수성과 모성적 본능으로 소중한 사람들을 지키는 따뜻한 수호자입니다.",
    description: {
      overview: "달의 지배를 받아 감정의 흐름에 민감하고 직관력이 탁월합니다.",
      strengths: ["깊은 공감 능력과 감수성", "강한 직관력", "가족과 공동체에 대한 헌신"],
      weaknesses: ["감정 기복이 심한 편", "집착과 의존 경향", "비판에 지나치게 예민"],
    },
  },
  Leo: {
    sign: "Leo", koreanName: "사자자리", element: "Fire", rulingPlanet: "태양 (Sun)",
    dateRange: "07-23 ~ 08-22",
    keywords: ["자신감 있는", "창의적", "관대한", "카리스마 있는"],
    summary: "타고난 카리스마와 창의성으로 무대의 중심을 즐기는 왕의 기질을 지닌 사람입니다.",
    description: {
      overview: "태양의 지배로 밝고 강렬한 에너지를 발산하며 리더십이 뛰어납니다.",
      strengths: ["강한 카리스마와 리더십", "창의적이고 풍부한 표현력", "관대하고 너그러운 성품"],
      weaknesses: ["자존심이 강하고 오만해질 수 있음", "인정욕구가 강함", "고집과 독선 경향"],
    },
  },
  Virgo: {
    sign: "Virgo", koreanName: "처녀자리", element: "Earth", rulingPlanet: "수성 (Mercury)",
    dateRange: "08-23 ~ 09-22",
    keywords: ["분석적", "세심한", "완벽주의", "실용적"],
    summary: "뛰어난 분석력과 세심함으로 완벽한 결과를 추구하는 현실적인 완벽주의자입니다.",
    description: {
      overview: "수성의 지배로 세밀한 분석과 실용적인 접근으로 문제를 해결합니다.",
      strengths: ["뛰어난 분석력과 꼼꼼함", "실용적이고 체계적인 사고", "강한 책임감과 헌신"],
      weaknesses: ["과도한 완벽주의로 인한 스트레스", "지나치게 비판적인 면", "변화에 느린 적응"],
    },
  },
  Libra: {
    sign: "Libra", koreanName: "천칭자리", element: "Air", rulingPlanet: "금성 (Venus)",
    dateRange: "09-23 ~ 10-22",
    keywords: ["균형 잡힌", "외교적", "공정한", "사교적"],
    summary: "조화와 공정함을 중시하며 모든 면을 균형 있게 바라보는 외교적인 사람입니다.",
    description: {
      overview: "금성의 지배로 아름다움과 조화를 추구하고 사람들 사이의 갈등을 중재합니다.",
      strengths: ["뛰어난 외교력과 협상 능력", "공정하고 균형 잡힌 판단", "우아하고 매력적인 사교성"],
      weaknesses: ["결단력 부족과 우유부단함", "갈등 회피 경향", "타인의 의견에 과도하게 의존"],
    },
  },
  Scorpio: {
    sign: "Scorpio", koreanName: "전갈자리", element: "Water", rulingPlanet: "명왕성 (Pluto)",
    dateRange: "10-23 ~ 11-21",
    keywords: ["강렬한", "직관적", "신비로운", "변혁적"],
    summary: "깊은 통찰력과 강렬한 집중력으로 숨겨진 진실을 파헤치는 신비로운 존재입니다.",
    description: {
      overview: "명왕성의 지배로 깊이 있는 감정과 변혁의 에너지를 가집니다.",
      strengths: ["강력한 직관력과 통찰력", "어떤 목표든 끝까지 파고드는 집중력", "깊고 의미 있는 관계 형성"],
      weaknesses: ["질투와 집착 경향", "불신과 의심이 강한 면", "복수심이 강함"],
    },
  },
  Sagittarius: {
    sign: "Sagittarius", koreanName: "사수자리", element: "Fire", rulingPlanet: "목성 (Jupiter)",
    dateRange: "11-22 ~ 12-21",
    keywords: ["모험적", "낙관적", "자유로운", "철학적"],
    summary: "세상을 탐험하며 지식과 자유를 추구하는 영원한 모험가입니다.",
    description: {
      overview: "목성의 지배로 낙관적이고 팽창하는 에너지로 새로운 지평을 열어갑니다.",
      strengths: ["풍부한 모험심과 개방성", "낙관적이고 긍정적인 에너지", "철학적 사고와 넓은 시야"],
      weaknesses: ["책임감과 마무리 능력 부족", "지나치게 직접적인 말투", "충동적인 결정"],
    },
  },
  Capricorn: {
    sign: "Capricorn", koreanName: "염소자리", element: "Earth", rulingPlanet: "토성 (Saturn)",
    dateRange: "12-22 ~ 01-19",
    keywords: ["야망 있는", "규율 있는", "인내하는", "현실적인"],
    summary: "높은 목표를 향해 묵묵히 정상을 오르는 야망과 규율의 화신입니다.",
    description: {
      overview: "토성의 지배로 엄격한 자기 규율과 장기적 목표 추구가 특징입니다.",
      strengths: ["강한 자기 규율과 인내력", "높은 목표 의식과 성취 욕구", "현실적이고 신뢰할 수 있는 판단"],
      weaknesses: ["지나치게 일 중심적인 성향", "감정 표현 어려움", "비관적이고 경직된 면"],
    },
  },
  Aquarius: {
    sign: "Aquarius", koreanName: "물병자리", element: "Air", rulingPlanet: "천왕성 (Uranus)",
    dateRange: "01-20 ~ 02-18",
    keywords: ["혁신적", "인도주의적", "독립적", "미래 지향적"],
    summary: "시대를 앞서가는 독창적인 사고로 더 나은 세상을 꿈꾸는 혁신가입니다.",
    description: {
      overview: "천왕성의 지배로 독창적이고 반전통적인 아이디어로 사회를 변화시킵니다.",
      strengths: ["혁신적이고 창의적인 사고", "인도주의적 가치관", "독립적이고 자유로운 정신"],
      weaknesses: ["감정적 거리감과 냉담한 면", "지나친 이상주의", "고집스럽고 예측불가한 행동"],
    },
  },
  Pisces: {
    sign: "Pisces", koreanName: "물고기자리", element: "Water", rulingPlanet: "해왕성 (Neptune)",
    dateRange: "02-19 ~ 03-20",
    keywords: ["직관적", "감수성 풍부", "공감적", "신비로운"],
    summary: "깊은 감수성과 공감력으로 예술과 영성의 세계에 깊이 연결된 사람입니다.",
    description: {
      overview: "해왕성의 지배로 경계를 초월하는 공감력과 직관력을 가집니다.",
      strengths: ["뛰어난 공감 능력과 감수성", "풍부한 상상력과 예술적 재능", "깊은 영적 직관력"],
      weaknesses: ["현실 감각 부족 경향", "의존성과 자기 희생 과잉", "경계 설정에 어려움"],
    },
  },
};