import { useCallback, useEffect, useRef } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { putProgress } from "../apis/putProgress";
import { useAccessToken } from "./useAuth";
import { READING_HISTORY_KEY } from "./useReadingHistory";

interface UseRecordProgressParams {
  bookId: number;
  // 지금 보이는 쪽. 본문이 아직 떠 있지 않으면 undefined
  page: number | undefined;
  // 지금 읽는 난이도
  level: number;
}

/**
 * 읽는 곳을 서버에 남긴다. 쪽이나 난이도가 바뀔 때마다 저장하고, 다 읽으면 recordFinish 로 알린다.
 * 저장은 읽기를 방해하지 않도록 조용히 하고, 로그인하지 않았으면 아무것도 하지 않는다.
 * 저장이 끝나면 읽은 기록(내 메뉴, 내 책)을 다시 받아오게 한다.
 */
export const useRecordProgress = ({
  bookId,
  page,
  level,
}: UseRecordProgressParams) => {
  const isLoggedIn = Boolean(useAccessToken());
  const queryClient = useQueryClient();
  // 다 읽었다고 이미 알린 책. 끝까지 스크롤하는 동안 알림이 계속 불려도 한 번만 보낸다
  const finishedBookIdRef = useRef<number | null>(null);

  const { mutate } = useMutation({
    mutationFn: putProgress,
    // 같은 책의 저장은 보낸 순서대로 하나씩 보낸다. 동시에 가면 서버에서 서로 덮어써 "다 읽음"이 사라질 수 있다
    scope: { id: `reading-progress-${bookId}` },
    // 다 읽음 알림이 실패했으면 다음에 다시 알릴 수 있게 푼다
    onError: (_error, variables) => {
      if (variables.finished) finishedBookIdRef.current = null;
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: [READING_HISTORY_KEY] }),
  });

  // 보낼 수 있는 상태(로그인, 본문이 떠 있음)이면 보내고 true, 아니면 true 가 아님
  const save = useCallback(
    (finished: boolean) => {
      if (!isLoggedIn || !Number.isInteger(bookId) || page === undefined) {
        return false;
      }
      mutate({ bookId, page, readingLevel: level, finished });
      return true;
    },
    [isLoggedIn, bookId, page, level, mutate],
  );

  useEffect(() => {
    save(false);
  }, [save]);

  const recordFinish = useCallback(() => {
    if (finishedBookIdRef.current === bookId) return;
    if (save(true)) finishedBookIdRef.current = bookId;
  }, [bookId, save]);

  return { recordFinish };
};
