import { useState } from "react";
import {
  SearchBar,
  CategoryTags,
  BookCarousel,
  BookCarouselSkeleton,
  ErrorContent,
} from "../components";
import { useGetAllBooks } from "../hooks/useGetAllBooks";
import { noImgIcon } from "../assets";
import { categories } from "../constants";
import { useNavigate } from "react-router";

export const Main = () => {
  const { data, error, isPending } = useGetAllBooks();
  const [showAllBooks, setShowAllBooks] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const allBooks = data ?? [];

  const isValidImageUrl = (url: string | null | undefined): boolean => {
    if (!url) return false;
    return url.startsWith("http://") || url.startsWith("https://");
  };

  // 검색 필터
  const filteredBooks = allBooks.filter(
    (book) =>
      book.title.toLowerCase().includes(query.toLowerCase()) ||
      book.author.toLowerCase().includes(query.toLowerCase()),
  );

  const displayedBooks = showAllBooks ? filteredBooks : filteredBooks;

  const isSearching = query.trim().length > 0;

  // 로딩 중에도 제목·검색바·카테고리는 먼저 보여주고, 책 영역만 스켈레톤으로 대신한다
  if (error) return <ErrorContent error={error} />;

  return (
    <div className="mx-auto w-full max-w-5xl bg-white px-6 pb-12 pt-8">
      <div className="mb-6">
        <h1 className="font-hsjandari mb-2 text-3xl leading-tight sm:text-4xl md:text-5xl">
          단어 하나가 장벽이
          <br />
          되지 않도록.
        </h1>
        <p className="font-hsjandari text-gray-500 md:text-lg">
          복잡한 세상을 '이해할 수 있는 언어'로
        </p>
      </div>

      {/* 검색바 */}
      <div className="mb-6">
        <SearchBar onSearch={setQuery} />
      </div>

      {/* 카테고리 태그 */}
      <CategoryTags categories={categories} />

      {/* 도서 섹션 */}
      <div className="mb-6 mt-3">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">
            {isSearching
              ? `검색 결과 (${filteredBooks.length})`
              : "월간 추천도서"}
          </h2>
          <button
            onClick={() => setShowAllBooks(!showAllBooks)}
            disabled={isPending}
            className="text-sm text-gray-600 hover:text-gray-900 transition-colors disabled:invisible"
          >
            {showAllBooks ? "접기" : "모두보기"}
          </button>
        </div>

        {isPending ? (
          <BookCarouselSkeleton />
        ) : filteredBooks.length === 0 ? (
          <p className="text-sm text-gray-500 text-center py-10">
            검색 결과가 없습니다.
          </p>
        ) : showAllBooks ? (
          <div className="grid grid-cols-3 gap-4 sm:grid-cols-4 md:grid-cols-5 md:gap-6 lg:grid-cols-6">
            {displayedBooks.map((book) => (
              <div key={book.id} className="flex flex-col">
                <img
                  src={
                    isValidImageUrl(book.imageUrl) ? book.imageUrl : noImgIcon
                  }
                  alt={book.title}
                  className="aspect-[2/3] w-full cursor-pointer rounded-lg object-cover shadow-md mb-2 transition-shadow hover:shadow-lg"
                  onError={(e) => {
                    e.currentTarget.src = noImgIcon;
                  }}
                  onClick={() => navigate(`/detail/${book.id}`)}
                />
                <h3 className="font-semibold text-sm line-clamp-2 mb-1">
                  {book.title}
                </h3>
                <p className="text-xs text-gray-600">{book.author}</p>
              </div>
            ))}
          </div>
        ) : (
          <BookCarousel
            books={displayedBooks}
            fallbackImage={noImgIcon}
            onSelect={(id) => navigate(`/detail/${id}`)}
          />
        )}
      </div>
    </div>
  );
};
