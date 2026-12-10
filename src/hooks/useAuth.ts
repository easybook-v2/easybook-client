import { useCallback, useSyncExternalStore } from "react";
import { useQuery } from "@tanstack/react-query";
import { getMe } from "../apis/getMe";
import {
  clearAccessToken,
  getAccessToken,
  subscribeAccessToken,
} from "../lib/auth";

const ME_STALE_TIME_MS = 5 * 60 * 1000;

/**
 * 로그인 상태. 토큰이 있으면 로그인한 것으로 보고, 내 정보(닉네임)는 서버에서 가져온다.
 * 토큰이 만료됐거나 잘못되면 서버가 401 을 주고, 그때 axios 가 토큰을 지워서 로그아웃 상태가 된다.
 */
export const useAuth = () => {
  const token = useSyncExternalStore(subscribeAccessToken, getAccessToken);

  const { data: user } = useQuery({
    queryKey: ["me", token],
    queryFn: getMe,
    enabled: Boolean(token),
    staleTime: ME_STALE_TIME_MS,
    retry: false,
  });

  const logout = useCallback(() => clearAccessToken(), []);

  return { isLoggedIn: Boolean(token), user, logout };
};
