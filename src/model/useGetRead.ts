import { useQuery } from "@tanstack/react-query";
import type { QueryClient } from "@tanstack/react-query";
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

/** 요청한 난이도 대신 원문이 왔다는 표시. 미리 읽기에서 이 응답을 캐시에 남기지 않으려고 던진다 */
class FallbackResponseError extends Error {}

/**
 * 다음 쪽을 조용히 미리 받아 같은 캐시 키에 넣어 둔다. 쪽을 넘기면 바로 보여줄 수 있다.
 * - 이미 받았으면 다시 요청하지 않는다. 받는 중이면 React Query 가 같은 요청으로 합친다.
 * - 한도 초과 등으로 원문이 대신 왔으면 저장하지 않는다. 저장하면 한도가 풀려도 그 난이도를 다시 시도하지 못한다.
 */
export const prefetchRead = (
  queryClient: QueryClient,
  bookId: string,
  page: number,
  readingLevel: number,
) => {
  const queryKey = readQueryKey(bookId, page, readingLevel);
  if (queryClient.getQueryState(queryKey)?.data !== undefined) return;
  return queryClient.prefetchQuery<BookType>({
    queryKey,
    queryFn: async () => {
      const result: BookType = await getRead(page, readingLevel, bookId);
      if (result.fallbackReason) throw new FallbackResponseError();
      return result;
    },
    retry: false,
  });
};

export const useGetRead = (
  page?: number,
  readingLevel?: number,
  bookId?: string,
  // false 이면 요청하지 않는다. 시작 난이도가 아직 정해지지 않았을 때 쓴다
  enabled = true,
) => {
  return useQuery<BookType>({
    queryKey: readQueryKey(bookId, page, readingLevel),
    queryFn: () => getRead(page, readingLevel, bookId),
    enabled,
    retry: false,
    refetchOnWindowFocus: false,
  });
};
