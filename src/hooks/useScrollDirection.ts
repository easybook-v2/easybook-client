import { useRef } from "react";

export type ScrollDirection = "up" | "down";

// 이만큼 이상 움직여야 스크롤 방향이 바뀐 것으로 본다
const SCROLL_DIRECTION_THRESHOLD_PX = 8;

/**
 * 스크롤 영역의 onScroll 에 붙이는 핸들러를 돌려준다.
 * 방향이 정해질 때마다 onChange 를 부르고, 맨 위로 돌아오면 항상 "up" 이다.
 */
export const useScrollDirection = (
  onChange: (direction: ScrollDirection) => void
) => {
  const lastScrollTopRef = useRef(0);

  return (e: React.UIEvent<HTMLElement>) => {
    const scrollTop = e.currentTarget.scrollTop;
    const delta = scrollTop - lastScrollTopRef.current;

    if (scrollTop <= 0) {
      onChange("up");
    } else if (Math.abs(delta) >= SCROLL_DIRECTION_THRESHOLD_PX) {
      onChange(delta > 0 ? "down" : "up");
    } else {
      return; // 작은 흔들림은 무시한다
    }
    lastScrollTopRef.current = scrollTop;
  };
};
