import { useNavigate } from "react-router";
import { noImgIcon } from "../assets";
import {
  ErrorContent,
  PageTopBar,
  ProgressBar,
  ReadBookListSkeleton,
} from "../components";
import type { IReadingRecord } from "../apis/getReadingHistory";
import { useGetAllBooks } from "../hooks/useGetAllBooks";
import { useReadingHistory } from "../hooks/useReadingHistory";
import { getReadingPercent } from "../lib/readingPercent";
import { formatReadingLevel } from "../lib/readingLevel";

// 2026.12.09 처럼 점으로 구분하고 월/일은 두 자리로 맞춘다
const formatDate = (isoDate: string) => {
  const date = new Date(isoDate);
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}.${month}.${day}`;
};

// 다 읽은 책은 "시작 ~ 다 읽은 날", 읽는 중이면 "시작 ~"
const formatReadingPeriod = ({ startedAt, finishedAt }: IReadingRecord) =>
  `${formatDate(startedAt)} ~${finishedAt ? ` ${formatDate(finishedAt)}` : ""}`;

export const MyBooks = () => {
  const { data, error, isPending } = useGetAllBooks();
  const allBooks = data || [];
  const navigate = useNavigate();

  // 서버에 남은 읽은 기록을 최근에 읽기 시작한 책부터. 책 목록에 없는 기록은 건너뛴다
  const {
    data: history = [],
    error: historyError,
    isLoading: isHistoryLoading,
  } = useReadingHistory();
  const readBooks = history.flatMap((record) => {
    const book = allBooks.find((item) => item.id === record.bookId);
    return book ? [{ book, record }] : [];
  });

  const isValidImageUrl = (url: string | null | undefined): boolean => {
    if (!url) return false;
    return url.startsWith("http://") || url.startsWith("https://");
  };

  const loadError = error ?? historyError;
  if (loadError) return <ErrorContent error={loadError} />;

  // 제목 줄은 그대로 두고 목록 자리만 스켈레톤으로 채운다
  const isLoading = isPending || isHistoryLoading;

  return (
    <div className="min-h-[calc(100dvh-var(--header-height))] bg-white">
      <PageTopBar>
        <h1 className="font-hsjandari text-2xl leading-10">최근에 읽은 책</h1>
      </PageTopBar>

      <div className="mx-auto w-full max-w-5xl px-6 py-6">
        {isLoading && <ReadBookListSkeleton />}

        {!isLoading && readBooks.length === 0 && (
          <p className="text-gray-400">아직 읽은 책이 없어요.</p>
        )}

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {readBooks.map(({ book, record }) => {
            const percent = getReadingPercent(
              record.lastPage,
              book.totalPages,
              !!record.finishedAt,
            );
            return (
              // 높이를 표지(w-24 의 2:3 = 144px)에 맞춰, 정보가 많아도 표지 밖으로 나가지 않는다
              <div
                key={book.id}
                className="mb-4 flex h-36 cursor-pointer gap-4"
                onClick={() => navigate(`/detail/${book.id}`)}
              >
                {/* 책 표지 */}
                <img
                  src={
                    isValidImageUrl(book.imageUrl) ? book.imageUrl : noImgIcon
                  }
                  alt={book.title}
                  className="aspect-[2/3] h-full shrink-0 rounded object-cover shadow-md"
                  onError={(e) => {
                    e.currentTarget.src = noImgIcon;
                  }}
                />

                {/* 책 정보 */}
                <div className="flex min-w-0 flex-1 flex-col justify-center gap-1 overflow-hidden">
                  <h2 className="line-clamp-2 font-semibold text-lg leading-tight">
                    {book.title}
                  </h2>
                  <p className="truncate text-gray-600 text-sm">
                    {book.author}
                  </p>
                  <p className="text-gray-500 text-sm">
                    총 {book.totalPages}쪽 · {percent}% ·{" "}
                    {formatReadingLevel(record.readingLevel)}
                  </p>
                  <ProgressBar percent={percent} />
                  <p className="text-teal-600 text-sm">
                    {formatReadingPeriod(record)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
