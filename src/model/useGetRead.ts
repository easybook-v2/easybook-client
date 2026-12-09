import { useQuery } from "@tanstack/react-query";
import { getRead } from "../apis/getRead";
import type { ContentFallbackReason } from "../lib/readFallback";

export interface BookType {
  page: number;
  /** 실제로 받은 난이도. 변환하지 못했으면 원문인 5 */
  readingLevel: number;
  content: string;
  totalPage: number;
  title: string;
  /** 요청한 난이도 (이 기능이 없는 예전 서버는 보내지 않는다) */
  requestedLevel?: number;
  /** 요청한 난이도 대신 원문을 받은 이유. 정상이면 null */
  fallbackReason?: ContentFallbackReason | null;
}

export const readQueryKey = (
  bookId?: string,
  page?: number,
  readingLevel?: number,
) => ["read", bookId, page, readingLevel] as const;

export const useGetRead = (
  page?: number,
  readingLevel?: number,
  bookId?: string
) => {
  return useQuery<BookType>({
    queryKey: readQueryKey(bookId, page, readingLevel),
    queryFn: () => getRead(page, readingLevel, bookId),
    retry: false,
    refetchOnWindowFocus: false,
  });
};
