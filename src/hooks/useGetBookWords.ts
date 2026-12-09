import { useQuery } from "@tanstack/react-query";
import { getBookWords } from "../apis/getBookWords";
import type { IBookWordsResponse } from "../apis/getBookWords";

export const useGetBookWords = (bookId?: string) => {
  return useQuery<IBookWordsResponse>({
    queryKey: ["bookWords", bookId],
    queryFn: () => getBookWords(bookId),
    enabled: !!bookId,
    retry: false,
    refetchOnWindowFocus: false,
    // 테스트할 때마다 단어 구성이 달라질 수 있어 캐시하지 않는다
    gcTime: 0,
  });
};
