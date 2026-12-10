import { instance } from "../lib";

export const getAllBooks = async () => {
  const res = await instance.get(`/books`);
  return res.data;
};
