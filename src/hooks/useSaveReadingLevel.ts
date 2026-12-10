import { useCallback } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { putReadingLevel } from "../apis/putReadingLevel";
import { getAccessToken } from "../lib/auth";
import { saveReadingLevel } from "../lib/readingLevel";
import { ME_QUERY_KEY } from "./useAuth";

/**
 * 내 읽기 난이도를 저장하는 함수를 돌려준다.
 * 이 브라우저에는 항상 저장하고, 로그인했으면 서버에도 보내서 다른 기기에서도 이어지게 한다.
 * 서버 저장이 실패해도 읽는 데는 지장이 없으니 조용히 넘어간다. 다음에 내 정보를 받을 때 다시 맞춘다.
 */
export const useSaveReadingLevel = () => {
  const queryClient = useQueryClient();

  const { mutate } = useMutation({
    mutationFn: putReadingLevel,
    // 연달아 바꿔도 보낸 순서대로 저장해야 마지막 선택이 남는다
    scope: { id: "reading-level" },
    // 서버가 돌려준 내 정보를 바로 쓰지 않고 다시 받는다. 그 사이 계정이 바뀌었어도 지금 계정 것만 갱신된다
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [ME_QUERY_KEY] }),
  });

  return useCallback(
    (level: number) => {
      saveReadingLevel(level);
      if (getAccessToken()) mutate(level);
    },
    [mutate],
  );
};
