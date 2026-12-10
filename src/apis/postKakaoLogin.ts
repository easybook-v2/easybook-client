import { instance } from "../lib";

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

// 서버가 잠들어 있으면 깨어나는 데 1분 넘게 걸릴 수 있어, 기본(60초)보다 오래 기다린다
const LOGIN_TIMEOUT_MS = 120000;

export const postKakaoLogin = async (
  code: string,
  redirectUri: string,
): Promise<IKakaoLoginResponse> => {
  const res = await instance.post(
    "/auth/kakao",
    { code, redirectUri },
    { timeout: LOGIN_TIMEOUT_MS },
  );
  return res.data;
};
