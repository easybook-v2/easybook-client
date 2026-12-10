import instance from "../lib/axios";
import type { IAuthUser } from "./postKakaoLogin";

// 내 읽기 난이도(1~5)를 서버에 저장한다. 바뀐 내 정보를 돌려준다
export const putReadingLevel = async (
  readingLevel: number,
): Promise<IAuthUser> => {
  const res = await instance.put("/auth/me/reading-level", { readingLevel });
  return res.data;
};
