import instance from "../lib/axios";

export interface IAuthUser {
  id: number;
  nickname: string;
}

export interface IKakaoLoginResponse {
  accessToken: string;
  user: IAuthUser;
}

export const postKakaoLogin = async (
  code: string,
  redirectUri: string,
): Promise<IKakaoLoginResponse> => {
  const res = await instance.post("/auth/kakao", { code, redirectUri });
  return res.data;
};
