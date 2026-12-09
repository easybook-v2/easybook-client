const STORAGE_KEY = "easybook:readingHistory";

export interface IReadingRecord {
  bookId: number;
  // 처음 읽기 시작한 시각 (ISO 문자열)
  startedAt: string;
  // 마지막 장 끝까지 처음 읽은 시각 (ISO 문자열). 아직 다 읽지 않았으면 없다
  finishedAt?: string;
  // 가장 멀리 읽은 쪽(장) 번호
  lastPage?: number;
}

const isValidDate = (value: unknown): value is string =>
  typeof value === "string" && !Number.isNaN(Date.parse(value));

const isRecord = (value: unknown): value is IReadingRecord => {
  const record = value as IReadingRecord;
  return (
    Number.isFinite(record?.bookId) &&
    isValidDate(record?.startedAt) &&
    (record.finishedAt === undefined || isValidDate(record.finishedAt)) &&
    (record.lastPage === undefined || Number.isFinite(record.lastPage))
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
    (a, b) => Date.parse(b.startedAt) - Date.parse(a.startedAt),
  );

const writeRecords = (records: IReadingRecord[]) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  } catch {
    // 저장소를 못 쓰는 환경이면 읽은 목록 없이 넘어간다
  }
};

// 이미 기록된 책이면 처음 시작한 시각을 그대로 둔다
export const recordReadingStart = (bookId: number) => {
  if (!Number.isFinite(bookId)) return;
  const records = readRecords();
  if (records.some((record) => record.bookId === bookId)) return;

  writeRecords([...records, { bookId, startedAt: new Date().toISOString() }]);
};

// 마지막 장 끝까지 읽은 날을 남긴다. 이미 다 읽은 책이면 처음 다 읽은 시각을 그대로 둔다
export const recordReadingFinish = (bookId: number) => {
  const records = readRecords();
  const target = records.find((record) => record.bookId === bookId);
  if (!target || target.finishedAt) return;

  const finishedAt = new Date().toISOString();
  writeRecords(
    records.map((record) =>
      record.bookId === bookId ? { ...record, finishedAt } : record,
    ),
  );
};

// 가장 멀리 읽은 쪽을 남긴다 (앞쪽으로 돌아가도 줄어들지 않는다)
export const recordReadingPage = (bookId: number, page: number) => {
  if (!Number.isFinite(page)) return;
  const records = readRecords();
  const target = records.find((record) => record.bookId === bookId);
  if (!target || (target.lastPage ?? 0) >= page) return;

  writeRecords(
    records.map((record) =>
      record.bookId === bookId ? { ...record, lastPage: page } : record,
    ),
  );
};

/**
 * 읽은 정도(%). 지금 쪽 앞까지를 읽은 것으로 세고,
 * 마지막 쪽 끝까지 읽으면(isFinished) 100% 이다.
 */
export const getReadingPercent = (
  page: number | undefined,
  totalPages: number,
  isFinished: boolean,
) => {
  if (isFinished) return 100;
  if (!page || totalPages <= 0) return 0;
  return Math.min(100, Math.round(((page - 1) / totalPages) * 100));
};
