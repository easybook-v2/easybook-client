import instance from "../lib/axios";

// 서버가 돌려주는 한 책의 읽은 기록. 로그인한 사용자 것만 오고, 최근에 읽기 시작한 책부터 온다
export interface IReadingRecord {
  bookId: number;
  // 처음 읽기 시작한 시각 (ISO 문자열)
  startedAt: string;
  // 마지막 쪽 끝까지 처음 읽은 시각. 아직 다 읽지 않았으면 null
  finishedAt: string | null;
  // 가장 멀리 읽은 쪽
  lastPage: number;
  // 마지막으로 읽은 난이도 (1~5)
  readingLevel: number;
}

export const getReadingHistory = async (): Promise<IReadingRecord[]> => {
  const res = await instance.get("/books/reading-history");
  return res.data;
};
