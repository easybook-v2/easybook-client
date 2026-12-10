import instance from "../lib/axios";
import type { IAuthUser } from "./postKakaoLogin";

export const getMe = async (): Promise<IAuthUser> => {
  const res = await instance.get("/auth/me");
  return res.data;
};
