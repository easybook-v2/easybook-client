import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const SWIPE_THRESHOLD_PX = 80;
const SWIPE_EXIT_MS = 200;

type SwipeDirection = "left" | "right";

/**
 * 좌우 스와이프로 읽기 쪽을 넘긴다. 왼쪽으로 밀면 다음 쪽, 오른쪽으로 밀면 이전 쪽.
 * 쪽이 넘어가는 동안 보여줄 애니메이션 방향을 돌려준다.
 */
export const usePageSwipe = (
  bookId?: string,
  page?: string,
  totalPage?: number
) => {
  const navigate = useNavigate();
  const [swipeDirection, setSwipeDirection] = useState<SwipeDirection | null>(
    null
  );

  useEffect(() => {
    let touchStartX = 0;

    const handleTouchStart = (e: TouchEvent) => {
      touchStartX = e.changedTouches[0].screenX;
    };

    const handleTouchEnd = (e: TouchEvent) => {
      const deltaX = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(deltaX) <= SWIPE_THRESHOLD_PX) return;

      const currentPage = Number(page);
      const isNext = deltaX < 0;
      const targetPage = isNext ? currentPage + 1 : currentPage - 1;
      const canMove = isNext
        ? targetPage <= (totalPage ?? currentPage)
        : targetPage >= 1;
      if (!canMove) return;

      setSwipeDirection(isNext ? "left" : "right");
      setTimeout(() => {
        // 쪽 이동은 기록에 쌓지 않아, 뒤로 가기가 곧바로 책 상세로 이어지게 한다
        navigate(`/read/${bookId}/${targetPage}`, { replace: true });
        setSwipeDirection(null);
      }, SWIPE_EXIT_MS);
    };

    window.addEventListener("touchstart", handleTouchStart);
    window.addEventListener("touchend", handleTouchEnd);

    return () => {
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [navigate, bookId, page, totalPage]);

  return swipeDirection;
};
