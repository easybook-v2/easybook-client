import { useCallback, useSyncExternalStore } from "react";
import { useQuery } from "@tanstack/react-query";
import { getMe } from "../apis/getMe";
import {
  clearAccessToken,
  getAccessToken,
  subscribeAccessToken,
} from "../lib/auth";
import { isKakaoLoginAvailable } from "../lib/kakaoLogin";

const ME_STALE_TIME_MS = 5 * 60 * 1000;

// 저장된 로그인 토큰. 로그인하거나 로그아웃하면 바뀐다. 사용자별로 캐시를 나눌 때 키로도 쓴다
export const useAccessToken = () =>
  useSyncExternalStore(subscribeAccessToken, getAccessToken);

/**
 * 로그인 상태. 토큰이 있으면 로그인한 것으로 보고, 내 정보(닉네임)는 서버에서 가져온다.
 * 토큰이 만료됐거나 잘못되면 서버가 401 을 주고, 그때 axios 가 토큰을 지워서 로그아웃 상태가 된다.
 */
export const useAuth = () => {
  const token = useAccessToken();

  const { data: user } = useQuery({
    queryKey: ["me", token],
    queryFn: getMe,
    enabled: Boolean(token),
    staleTime: ME_STALE_TIME_MS,
    retry: false,
  });

  const logout = useCallback(() => clearAccessToken(), []);

  const isLoggedIn = Boolean(token);
  // 책은 로그인해야 볼 수 있다. 다만 카카오 키가 없는 환경에서는 로그인할 방법이 없으니 막지 않는다.
  const isLoginRequired = isKakaoLoginAvailable && !isLoggedIn;

  return { isLoggedIn, isLoginRequired, user, logout };
};
