import { useState } from "react";
import { useNavigate } from "react-router";
import { noImgIcon } from "../assets";
import { BackButton, ErrorContent, LoadingContent } from "../components";
import { useGetAllBooks } from "../hooks/useGetAllBooks";
import { getReadingHistory } from "../lib/readingHistory";

const formatStartedDate = (startedAt: string) =>
  new Date(startedAt).toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

export const MyBooks = () => {
  const { data, error, isPending } = useGetAllBooks();
  const allBooks = data || [];
  const navigate = useNavigate();

  // 읽기 시작한 책을 최근 순으로. 책 목록에 없는 기록은 건너뛴다
  const [history] = useState(getReadingHistory);
  const readBooks = history.flatMap(({ bookId, startedAt }) => {
    const book = allBooks.find((item) => item.id === bookId);
    return book ? [{ book, startedAt }] : [];
  });

  const isValidImageUrl = (url: string | null | undefined): boolean => {
    if (!url) return false;
    return url.startsWith("http://") || url.startsWith("https://");
  };

  if (isPending) return <LoadingContent />;

  if (error) return <ErrorContent error={error} />;

  return (
    <div className="mx-auto min-h-[calc(100dvh-var(--header-height))] w-full max-w-5xl bg-white px-6 py-6">
      <BackButton className="sticky top-[var(--header-height)] z-20 bg-white/90 shadow-sm -ml-2 mb-2" />
      <h1 className="text-2xl font-bold mb-6">최근에 읽은 책</h1>

      {readBooks.length === 0 && (
        <p className="text-gray-400">아직 읽은 책이 없어요.</p>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {readBooks.map(({ book, startedAt }) => (
          <div
            key={book.id}
            className="flex cursor-pointer gap-4 pb-4"
            onClick={() => navigate(`/detail/${book.id}`)}
          >
            {/* 책 표지 */}
            <img
              src={isValidImageUrl(book.imageUrl) ? book.imageUrl : noImgIcon}
              alt={book.title}
              className="aspect-[2/3] w-24 shrink-0 rounded object-cover shadow-md"
              onError={(e) => {
                e.currentTarget.src = noImgIcon;
              }}
            />

            {/* 책 정보 */}
            <div className="flex flex-col justify-center gap-1">
              <h2 className="font-semibold text-lg leading-tight">
                {book.title}
              </h2>
              <p className="text-gray-600 text-sm">{book.author}</p>
              <p className="text-gray-400 text-sm">{book.totalPages}쪽</p>
              <p className="text-teal-600 text-sm">
                {formatStartedDate(startedAt)} 시작
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
