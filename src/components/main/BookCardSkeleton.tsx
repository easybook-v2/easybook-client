import { Skeleton } from "../feedback/Skeleton";

interface BookCardSkeletonProps {
  /** 카드 폭 등 배치는 쓰는 쪽에서 정한다 (캐러셀: 카드 폭, 그리드: 칸 크기) */
  className?: string;
}

// 책 카드(표지 + 제목 + 저자)와 같은 비율·둥글기·그림자·줄 높이로 만든 자리 표시.
// 실제 카드로 바뀔 때 레이아웃이 움직이지 않도록 치수를 맞춘다.
export const BookCardSkeleton = ({ className = "" }: BookCardSkeletonProps) => (
  <div className={className}>
    <Skeleton className="mb-2 aspect-[2/3] w-full rounded-lg shadow-md" />
    <Skeleton className="mb-1 h-5 w-4/5 rounded" />
    <Skeleton className="h-4 w-1/2 rounded" />
  </div>
);
