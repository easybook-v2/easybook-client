import instance from "../lib/axios";

export interface IProgressPayload {
  bookId: number;
  // 지금 보는 쪽
  page: number;
  // 지금 읽는 난이도 (1~5)
  readingLevel: number;
  // 마지막 쪽 끝까지 읽었으면 true
  finished: boolean;
}

// 읽던 곳을 서버에 남긴다. 로그인한 사용자만 저장된다
export const putProgress = async (payload: IProgressPayload): Promise<void> => {
  await instance.put(`/books/${payload.bookId}/progress`, payload);
};
