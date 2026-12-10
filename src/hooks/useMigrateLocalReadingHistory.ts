import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { postReadingHistoryImport } from "../apis/postReadingHistoryImport";
import {
  clearLegacyReadingHistory,
  readLegacyReadingHistory,
} from "../lib/legacyReadingHistory";
import { useAccessToken } from "./useAuth";
import { READING_HISTORY_KEY } from "./useReadingHistory";

/**
 * 로그인했을 때, 서버에 저장하기 전에 이 브라우저에 쌓인 읽은 기록이 있으면 서버로 옮기고 지운다.
 * 옮기지 못하면 지우지 않고 다음에 로그인했을 때 다시 시도한다. 서버가 기록을 합치므로 두 번 보내도 안전하다.
 */
export const useMigrateLocalReadingHistory = () => {
  const isLoggedIn = Boolean(useAccessToken());
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!isLoggedIn) return;
    const records = readLegacyReadingHistory();
    if (records.length === 0) return;

    postReadingHistoryImport(records)
      .then(() => {
        clearLegacyReadingHistory();
        return queryClient.invalidateQueries({
          queryKey: [READING_HISTORY_KEY],
        });
      })
      .catch(() => {
        // 이번에는 옮기지 못했다. 기록은 그대로 두었으니 다음 로그인 때 다시 시도한다
      });
  }, [isLoggedIn, queryClient]);
};
