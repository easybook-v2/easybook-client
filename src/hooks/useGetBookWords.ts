import { queryOptions, useQuery } from "@tanstack/react-query";
import { getBookWords } from "../apis/getBookWords";

// 읽기 버튼에서 미리 불러온 단어를 Test1이 그대로 쓰도록 짧게만 보관한다.
// (테스트할 때마다 단어 구성이 달라질 수 있어 오래 캐시하지 않는다)
const BOOK_WORDS_CACHE_MS = 30 * 1000;

export const bookWordsQueryOptions = (bookId?: string) =>
  queryOptions({
    queryKey: ["bookWords", bookId],
    queryFn: () => getBookWords(bookId),
    enabled: !!bookId,
    retry: false,
    refetchOnWindowFocus: false,
    staleTime: BOOK_WORDS_CACHE_MS,
    gcTime: BOOK_WORDS_CACHE_MS,
  });

export const useGetBookWords = (bookId?: string) => {
  return useQuery(bookWordsQueryOptions(bookId));
};
