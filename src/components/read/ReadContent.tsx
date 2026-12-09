import { memo, useEffect, useRef } from "react";
import { useScrollDirection } from "../../hooks";
import type { ScrollDirection } from "../../hooks";
import { Skeleton } from "../feedback/Skeleton";

// 본문이 오기 전에 글 단락처럼 보이게 하는 줄 수 (글자 크기는 아래 본문과 같은 행간으로 맞춘다)
const SKELETON_LINES = 9;

// 본문 맨 아래에서 이만큼 안쪽이면 끝까지 읽은 것으로 본다
const END_OF_TEXT_TOLERANCE_PX = 24;

const isScrolledToEnd = (element: HTMLElement) =>
  element.scrollHeight - element.scrollTop - element.clientHeight <=
  END_OF_TEXT_TOLERANCE_PX;

interface ReadContentProps {
  /** undefined 이면 아직 오지 않은 것이다 (isError 가 아니면 자리 표시를 보여준다) */
  content?: string;
  /** 본문을 받아오지 못했다 */
  isError?: boolean;
  /** 본문을 기다리는 동안 자리 표시 아래에 보여줄 안내 (예: 변환 중) */
  loadingMessage?: string;
  onScrollDirection: (direction: ScrollDirection) => void;
  /** 본문 끝까지 내려가면 부른다 (본문이 짧아 스크롤이 없으면 바로 부른다) */
  onReachEnd?: () => void;
}

const ReadContentSkeleton = ({ message }: { message?: string }) => (
  <div role="status">
    <span className="sr-only">본문을 불러오는 중이에요.</span>
    <div className="space-y-[18px] md:space-y-5">
      {Array.from({ length: SKELETON_LINES }, (_, index) => (
        <Skeleton
          key={index}
          className={`h-5 rounded ${index === SKELETON_LINES - 1 ? "w-2/3" : "w-full"}`}
        />
      ))}
    </div>
    {message && (
      <p className="mt-6 text-center text-sm text-slate-600">{message}</p>
    )}
  </div>
);

// 스크롤되는 본문
export const ReadContent = memo(function ReadContent({
  content,
  isError,
  loadingMessage,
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
        {content !== undefined ? (
          <div className="space-y-6 text-[17px] leading-9 text-slate-900/90 md:text-lg md:leading-10">
            <p>{content}</p>
          </div>
        ) : isError ? (
          <p role="alert" className="text-slate-700">
            본문을 불러오지 못했어요. 잠시 뒤에 다시 시도해 주세요.
          </p>
        ) : (
          <ReadContentSkeleton message={loadingMessage} />
        )}
      </div>
    </div>
  );
});
