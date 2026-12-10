import { Skeleton } from "../feedback/Skeleton";

interface ReadBookListSkeletonProps {
  /** 보여줄 카드 수 */
  count?: number;
}

// 읽은 책 목록(Mybooks)과 같은 격자·카드 높이(h-36)로 자리를 잡아 두는 로딩 화면
export const ReadBookListSkeleton = ({
  count = 3,
}: ReadBookListSkeletonProps) => (
  <div
    role="status"
    aria-busy="true"
    aria-label="읽은 책을 불러오는 중"
    className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
  >
    {Array.from({ length: count }, (_, index) => (
      <div key={index} className="mb-4 flex h-36 gap-4">
        <Skeleton className="aspect-[2/3] h-full shrink-0 rounded shadow-md" />
        <div className="flex min-w-0 flex-1 flex-col justify-center gap-2">
          <Skeleton className="h-5 w-4/5 rounded" />
          <Skeleton className="h-4 w-1/2 rounded" />
          <Skeleton className="h-4 w-2/3 rounded" />
          <Skeleton className="h-2 w-full rounded-full" />
          <Skeleton className="h-4 w-1/2 rounded" />
        </div>
      </div>
    ))}
  </div>
);
