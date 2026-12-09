import { memo } from "react";
import { useScrollDirection } from "../../hooks";
import type { ScrollDirection } from "../../hooks";

interface ReadContentProps {
  title?: string;
  author?: string;
  content?: string;
  page?: number;
  totalPage?: number;
  onScrollDirection: (direction: ScrollDirection) => void;
}

// 제목/장 정보와 스크롤되는 본문
export const ReadContent = memo(function ReadContent({
  title,
  author,
  content,
  page,
  totalPage,
  onScrollDirection,
}: ReadContentProps) {
  const handleScroll = useScrollDirection(onScrollDirection);

  return (
    <div className="flex flex-col h-full animate-fadeIn">
      <div className="text-center mb-6">
        <div className="text-sm font-semibold text-slate-700">
          {totalPage}장 중 제{page}장
        </div>
        <div className="mt-2 text-xl font-bold text-slate-900">{title}</div>
        <div className="mt-1 text-sm text-slate-600">{author}</div>
      </div>

      <div className="flex-1 overflow-y-auto px-2" onScroll={handleScroll}>
        <div className="space-y-6 text-[17px] leading-9 text-slate-900/90 md:text-lg md:leading-10">
          <p>{content}</p>
        </div>
      </div>
    </div>
  );
});
