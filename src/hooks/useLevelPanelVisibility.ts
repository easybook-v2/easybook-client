import { useCallback, useEffect, useRef, useState } from "react";
import type { ScrollDirection } from "./useScrollDirection";

// 난이도 영역이 접히고 펼쳐지는 시간. 이 동안의 스크롤 이벤트는 방향 판단에서 뺀다
// (영역 높이가 변하면서 생기는 스크롤로 다시 토글되어 깜빡이는 것을 막는다)
export const LEVEL_PANEL_TRANSITION_MS = 300;

/**
 * 아래로 스크롤하면 난이도 영역을 접어 읽을 공간을 넓히고, 위로 스크롤하면 다시 펼친다.
 * 쪽이 바뀌면 다시 보여준다.
 */
export const useLevelPanelVisibility = (page?: string) => {
  const [isVisible, setIsVisible] = useState(true);
  const lockUntilRef = useRef(0);

  const [shownPage, setShownPage] = useState(page);
  if (page !== shownPage) {
    setShownPage(page);
    setIsVisible(true);
  }

  useEffect(() => {
    lockUntilRef.current = Date.now() + LEVEL_PANEL_TRANSITION_MS;
  }, [isVisible]);

  const handleScrollDirection = useCallback((direction: ScrollDirection) => {
    if (Date.now() < lockUntilRef.current) return;
    setIsVisible(direction === "up");
  }, []);

  return { isVisible, handleScrollDirection };
};
