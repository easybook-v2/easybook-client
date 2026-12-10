import { BookCover } from "./BookCover";
import type { CarouselBook } from "./BookCarousel";

interface BookGridProps {
  books: CarouselBook[];
  fallbackImage: string;
  onSelect: (id: CarouselBook["id"]) => void;
}

// "모두보기"로 펼쳤을 때 책을 격자로 늘어놓는다
export const BookGrid = ({ books, fallbackImage, onSelect }: BookGridProps) => (
  <div className="grid grid-cols-3 gap-4 sm:grid-cols-4 md:grid-cols-5 md:gap-6 lg:grid-cols-6">
    {books.map((book) => (
      <div
        key={book.id}
        className="flex cursor-pointer flex-col"
        onClick={() => onSelect(book.id)}
      >
        <BookCover
          src={book.imageUrl}
          alt={book.title}
          fallbackImage={fallbackImage}
          className="mb-2 w-full rounded-lg shadow-md transition-shadow hover:shadow-lg"
        />
        <h3 className="mb-1 line-clamp-2 text-sm font-semibold">
          {book.title}
        </h3>
        <p className="text-xs text-gray-600">{book.author}</p>
      </div>
    ))}
  </div>
);
