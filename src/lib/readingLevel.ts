const STORAGE_KEY = "easybook:readingLevel";

export const MIN_READING_LEVEL = 1;
export const MAX_READING_LEVEL = 5;
// 레벨 테스트를 안 했거나 건너뛰었을 때는 AI 변환 없이 원문으로 시작한다
export const DEFAULT_READING_LEVEL = MAX_READING_LEVEL;

// 서버에서 받은 값처럼 믿을 수 없는 값도 받을 수 있게 unknown 으로 받는다
export const isValidReadingLevel = (level: unknown): level is number =>
  typeof level === "number" &&
  Number.isInteger(level) &&
  level >= MIN_READING_LEVEL &&
  level <= MAX_READING_LEVEL;

// 5단계는 AI 변환 없는 원문이다
export const formatReadingLevel = (level: number) =>
  level >= MAX_READING_LEVEL ? "원문" : `${level}단계`;

// 레벨 테스트로 저장해 둔 추천 레벨. 없거나 잘못된 값이면 null
export const getSavedReadingLevel = (): number | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) return null;
    const level = Number(raw);
    return isValidReadingLevel(level) ? level : null;
  } catch {
    return null;
  }
};

export const clearSavedReadingLevel = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // 저장소를 못 쓰는 환경이면 지울 값도 없다
  }
};

export const saveReadingLevel = (level: number) => {
  if (!isValidReadingLevel(level)) return;
  try {
    localStorage.setItem(STORAGE_KEY, String(level));
  } catch {
    // 저장소를 못 쓰는 환경이면 추천 레벨 없이 기본값으로 읽는다
  }
};
