import { memo, useEffect, useRef } from "react";
import { useScrollDirection } from "../../hooks";
import type { ScrollDirection } from "../../hooks";

// 본문 맨 아래에서 이만큼 안쪽이면 끝까지 읽은 것으로 본다
const END_OF_TEXT_TOLERANCE_PX = 24;

const isScrolledToEnd = (element: HTMLElement) =>
  element.scrollHeight - element.scrollTop - element.clientHeight <=
  END_OF_TEXT_TOLERANCE_PX;

interface ReadContentProps {
  content?: string;
  onScrollDirection: (direction: ScrollDirection) => void;
  /** 본문 끝까지 내려가면 부른다 (본문이 짧아 스크롤이 없으면 바로 부른다) */
  onReachEnd?: () => void;
}

// 스크롤되는 본문
export const ReadContent = memo(function ReadContent({
  content,
  onScrollDirection,
  onReachEnd,
}: ReadContentProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const handleScrollDirection = useScrollDirection(onScrollDirection);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    handleScrollDirection(e);
    if (isScrolledToEnd(e.currentTarget)) onReachEnd?.();
  };

  // 본문이 한 화면에 다 들어와 스크롤 이벤트가 없는 경우도 끝까지 읽은 것이다
  useEffect(() => {
    const element = scrollRef.current;
    if (!content || !element || !onReachEnd) return;
    if (isScrolledToEnd(element)) onReachEnd();
  }, [content, onReachEnd]);

  return (
    <div className="flex flex-col h-full animate-fadeIn">
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-2"
        onScroll={handleScroll}
      >
        <div className="space-y-6 text-[17px] leading-9 text-slate-900/90 md:text-lg md:leading-10">
          <p>{content}</p>
        </div>
      </div>
    </div>
  );
});
