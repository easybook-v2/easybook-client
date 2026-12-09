const STORAGE_KEY = "easybook:readingHistory";

export interface IReadingRecord {
  bookId: number;
  // 처음 읽기 시작한 시각 (ISO 문자열)
  startedAt: string;
}

const isRecord = (value: unknown): value is IReadingRecord => {
  const record = value as IReadingRecord;
  return (
    Number.isFinite(record?.bookId) &&
    typeof record?.startedAt === "string" &&
    !Number.isNaN(Date.parse(record.startedAt))
  );
};

const readRecords = (): IReadingRecord[] => {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    return Array.isArray(parsed) ? parsed.filter(isRecord) : [];
  } catch {
    return [];
  }
};

// 최근에 읽기 시작한 책부터
export const getReadingHistory = (): IReadingRecord[] =>
  readRecords().sort(
    (a, b) => Date.parse(b.startedAt) - Date.parse(a.startedAt)
  );

// 이미 기록된 책이면 처음 시작한 시각을 그대로 둔다
export const recordReadingStart = (bookId: number) => {
  if (!Number.isFinite(bookId)) return;
  const records = readRecords();
  if (records.some((record) => record.bookId === bookId)) return;

  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify([
        ...records,
        { bookId, startedAt: new Date().toISOString() },
      ])
    );
  } catch {
    // 저장소를 못 쓰는 환경이면 읽은 목록 없이 넘어간다
  }
};
