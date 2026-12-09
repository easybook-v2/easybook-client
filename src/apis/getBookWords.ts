import instance from "../lib/axios";

export interface IBookWordsResponse {
  words: string[];
}

export const getBookWords = async (
  bookId?: string
): Promise<IBookWordsResponse> => {
  const res = await instance.get(`/books/${bookId}/words`);
  return res.data;
};
