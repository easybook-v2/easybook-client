// 서버에 읽은 기록을 저장하기 전에 이 브라우저에만 쌓아 두던 기록.
// 새로 쌓지는 않고, 로그인했을 때 서버로 옮긴 뒤 지우는 데만 쓴다.
const STORAGE_KEY = "easybook:readingHistory";

export interface ILegacyReadingRecord {
  bookId: number;
  // 처음 읽기 시작한 시각 (ISO 문자열)
  startedAt: string;
  // 마지막 장 끝까지 처음 읽은 시각 (ISO 문자열). 아직 다 읽지 않았으면 없다
  finishedAt?: string;
  // 가장 멀리 읽은 쪽 번호
  lastPage?: number;
}

const isValidDate = (value: unknown): value is string =>
  typeof value === "string" && !Number.isNaN(Date.parse(value));

const isRecord = (value: unknown): value is ILegacyReadingRecord => {
  const record = value as ILegacyReadingRecord;
  return (
    Number.isInteger(record?.bookId) &&
    record.bookId > 0 &&
    isValidDate(record.startedAt) &&
    (record.finishedAt === undefined || isValidDate(record.finishedAt)) &&
    (record.lastPage === undefined ||
      (Number.isInteger(record.lastPage) && record.lastPage >= 1))
  );
};

export const readLegacyReadingHistory = (): ILegacyReadingRecord[] => {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    return Array.isArray(parsed) ? parsed.filter(isRecord) : [];
  } catch {
    return [];
  }
};

export const clearLegacyReadingHistory = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // 저장소를 못 쓰는 환경이면 지울 기록도 없다
  }
};
