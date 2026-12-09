import { useQuery } from "@tanstack/react-query";
import { getAllBooks } from "../apis/getAllBooks";

export interface IBookType {
  id: number;
  title: string;
  author: string;
  totalPages: number;
  imageUrl: string;
}

export const useGetAllBooks = () => {
  return useQuery<IBookType[]>({
    queryKey: ["books"],
    queryFn: getAllBooks,
    staleTime: 60 * 1000,
  });
};
