import { Skeleton } from "./Skeleton";

interface SkeletonTextProps {
  /** 줄 수. 마지막 줄은 짧게 보여 글 단락처럼 보인다 */
  lines?: number;
  className?: string;
}

// 여러 줄짜리 글(설명 등)의 자리 표시. 줄 높이는 본문 글자(text-base)에 맞춘다.
export const SkeletonText = ({
  lines = 3,
  className = "",
}: SkeletonTextProps) => (
  <div className={`space-y-2 ${className}`}>
    {Array.from({ length: lines }, (_, index) => (
      <Skeleton
        key={index}
        className={`h-4 rounded ${index === lines - 1 ? "w-2/3" : "w-full"}`}
      />
    ))}
  </div>
);
