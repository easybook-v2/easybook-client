import { BookCardSkeleton } from "./BookCardSkeleton";
import { CARD_BASIS } from "./BookCarousel";

interface BookCarouselSkeletonProps {
  /** 보여줄 카드 수. 가장 넓은 화면(5권)을 채우고 남도록 기본 6장 */
  count?: number;
}

// 캐러셀과 같은 카드 폭·간격으로 자리를 잡아 두는 로딩 화면.
// 스크롤/화살표는 없고, 화면 밖으로 넘치는 카드는 잘라낸다.
export const BookCarouselSkeleton = ({
  count = 6,
}: BookCarouselSkeletonProps) => (
  <div
    role="status"
    aria-busy="true"
    aria-label="책 목록을 불러오는 중"
    className="flex gap-4 overflow-hidden md:gap-6"
  >
    {Array.from({ length: count }, (_, index) => (
      <BookCardSkeleton key={index} className={`${CARD_BASIS} shrink-0`} />
    ))}
  </div>
);
