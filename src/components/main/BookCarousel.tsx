import { useCallback, useEffect, useRef, useState } from "react";

export interface CarouselBook {
  id: number | string;
  title: string;
  author: string;
  imageUrl?: string | null;
}

interface BookCarouselProps {
  books: CarouselBook[];
  fallbackImage: string;
  onSelect: (id: CarouselBook["id"]) => void;
}

const isValidImageUrl = (url?: string | null): url is string =>
  !!url && (url.startsWith("http://") || url.startsWith("https://"));

// 화면 폭별로 한 번에 보이는 책 수(2/3/4/5권)에 맞춰 카드 폭을 계산한다.
// gap: 1rem(기본) / 1.5rem(md 이상)
export const CARD_BASIS =
  "basis-[calc((100%_-_1rem)/2)] sm:basis-[calc((100%_-_2rem)/3)] md:basis-[calc((100%_-_4.5rem)/4)] lg:basis-[calc((100%_-_6rem)/5)]";

const ArrowButton = ({
  direction,
  onClick,
}: {
  direction: "prev" | "next";
  onClick: () => void;
}) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={direction === "prev" ? "이전 책" : "다음 책"}
    className={`absolute top-[38%] z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white/95 text-gray-700 shadow-md transition hover:bg-white active:scale-95 ${
      direction === "prev" ? "left-1" : "right-1"
    }`}
  >
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d={direction === "prev" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"}
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </button>
);

export const BookCarousel = ({
  books,
  fallbackImage,
  onSelect,
}: BookCarouselProps) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const updateArrows = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateArrows();
    const el = trackRef.current;
    if (!el) return;
    const observer = new ResizeObserver(updateArrows);
    observer.observe(el);
    return () => observer.disconnect();
  }, [updateArrows, books.length]);

  // 화살표 한 번에 책 한 권(카드 폭 + 간격)만큼 이동
  const scrollByOne = (direction: 1 | -1) => {
    const el = trackRef.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    el.scrollBy({
      left: direction * (card.offsetWidth + gap),
      behavior: "smooth",
    });
  };

  return (
    <div className="relative">
      <div
        ref={trackRef}
        onScroll={updateArrows}
        className="scrollbar-hide flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth md:gap-6"
      >
        {books.map((book) => (
          <div
            key={book.id}
            className={`${CARD_BASIS} shrink-0 cursor-pointer snap-start`}
            onClick={() => onSelect(book.id)}
          >
            <img
              src={
                isValidImageUrl(book.imageUrl) ? book.imageUrl : fallbackImage
              }
              alt={book.title}
              className="mb-2 aspect-[2/3] w-full rounded-lg object-cover shadow-md transition-shadow hover:shadow-lg"
              onError={(e) => {
                e.currentTarget.src = fallbackImage;
              }}
            />
            <h3 className="mb-1 line-clamp-2 text-sm font-semibold">
              {book.title}
            </h3>
            <p className="text-xs text-gray-600">{book.author}</p>
          </div>
        ))}
      </div>

      {canPrev && (
        <ArrowButton direction="prev" onClick={() => scrollByOne(-1)} />
      )}
      {canNext && (
        <ArrowButton direction="next" onClick={() => scrollByOne(1)} />
      )}
    </div>
  );
};
