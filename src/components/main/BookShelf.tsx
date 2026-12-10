import { noImgIcon } from "../../assets";
import { BookCarousel, type CarouselBook } from "./BookCarousel";
import { BookCarouselSkeleton } from "./BookCarouselSkeleton";
import { BookGrid } from "./BookGrid";

interface BookShelfProps {
  books: CarouselBook[];
  // 책 목록을 아직 받는 중이면 스켈레톤을 보여준다
  isPending: boolean;
  // true 면 격자로 모두 보여주고, false 면 가로로 넘겨 보는 캐러셀
  showAll: boolean;
  onSelect: (id: CarouselBook["id"]) => void;
}

// 책 목록 영역. 받는 중 / 결과 없음 / 모두보기 / 캐러셀 중 하나를 보여준다
export const BookShelf = ({
  books,
  isPending,
  showAll,
  onSelect,
}: BookShelfProps) => {
  if (isPending) return <BookCarouselSkeleton />;

  if (books.length === 0) {
    return (
      <p className="py-10 text-center text-sm text-gray-500">
        검색 결과가 없습니다.
      </p>
    );
  }

  return showAll ? (
    <BookGrid books={books} fallbackImage={noImgIcon} onSelect={onSelect} />
  ) : (
    <BookCarousel
      books={books}
      fallbackImage={noImgIcon}
      onSelect={onSelect}
    />
  );
};
