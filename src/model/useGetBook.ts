import { useQuery } from "@tanstack/react-query";
import { getBook } from "../apis/getBook";

interface BookType {
  id: number;
  title: string;
  author: string;
  totalPages: number;
  // 로그인하지 않았거나 읽은 적이 없으면 서버가 비워서 보낸다
  currentPage?: number | null;
  // 이 책을 마지막으로 읽던 난이도 (1~5)
  currentReadingLevel?: number | null;
  imageUrl: string;
  description: string;
}

export const useGetBook = (id?: string) => {
  return useQuery<BookType>({
    queryKey: [id, "post"],
    queryFn: () => getBook(id),
    enabled: !!id,
  });
};
