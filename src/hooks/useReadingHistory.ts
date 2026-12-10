import { useQuery } from "@tanstack/react-query";
import { getReadingHistory, type IReadingRecord } from "../apis/getReadingHistory";
import { useAccessToken } from "./useAuth";

// 읽은 기록 캐시를 한꺼번에 무효화할 때 쓰는 키 앞부분
export const READING_HISTORY_KEY = "readingHistory";

const READING_HISTORY_STALE_TIME_MS = 30 * 1000;

/**
 * 로그인한 사용자의 읽은 기록 (최근에 읽기 시작한 책부터).
 * 로그인하지 않았으면 가져오지 않는다. 토큰을 키에 넣어서 계정을 바꿔 로그인해도 이전 계정의 기록이 보이지 않는다.
 */
export const useReadingHistory = () => {
  const token = useAccessToken();

  return useQuery<IReadingRecord[]>({
    queryKey: [READING_HISTORY_KEY, token],
    queryFn: getReadingHistory,
    enabled: Boolean(token),
    staleTime: READING_HISTORY_STALE_TIME_MS,
  });
};
