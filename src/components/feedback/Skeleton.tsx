interface SkeletonProps {
  /** 크기·모양은 호출하는 쪽에서 정한다 (예: "h-4 w-1/2", "aspect-[2/3] rounded-lg") */
  className?: string;
}

// 데이터가 오기 전에 자리를 잡아 두는 회색 조각.
// 움직임 줄이기 설정을 쓰는 사용자에게는 깜빡임 없이 정적으로 보인다.
export const Skeleton = ({ className = "" }: SkeletonProps) => (
  <div
    aria-hidden="true"
    className={`bg-gray-200 motion-safe:animate-pulse ${className}`}
  />
);
