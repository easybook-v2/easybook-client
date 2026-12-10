import instance from "../lib/axios";

export interface IAuthUser {
  id: number;
  nickname: string;
  // 레벨 테스트로 정한 내 읽기 난이도 (1~5). 아직 정하지 않았으면 null
  readingLevel: number | null;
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
