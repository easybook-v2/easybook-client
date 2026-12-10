import { noImgIcon } from "../../assets";
import { useGetAllBooks } from "../../hooks/useGetAllBooks";
import { useReadingHistory } from "../../hooks/useReadingHistory";
import { getReadingPercent } from "../../lib/readingPercent";
import { BookCover } from "../main/BookCover";

// 메뉴 안에 보이는 책 수. 전체는 내 책 페이지에서 본다
const RECENT_BOOK_LIMIT = 2;

interface RecentBooksProps {
  onSelectBook: (bookId: number) => void;
}

// 서버에 남은 읽은 기록 중 최근에 읽기 시작한 책 몇 권
export const RecentBooks = ({ onSelectBook }: RecentBooksProps) => {
  const { data: books } = useGetAllBooks();
  const { data: history, isError, refetch } = useReadingHistory();

  if (isError) {
    return (
      <button
        type="button"
        className="text-xs text-gray-500 underline"
        onClick={() => refetch()}
      >
        기록을 불러오지 못했어요. 다시 시도
      </button>
    );
  }

  if (!books || !history) {
    return <p className="text-xs text-gray-400">불러오는 중…</p>;
  }

  // 책 목록에 없는 기록은 건너뛴다
  const recent = history
    .flatMap((record) => {
      const book = books.find((item) => item.id === record.bookId);
      return book ? [{ book, record }] : [];
    })
    .slice(0, RECENT_BOOK_LIMIT);

  if (recent.length === 0) {
    return <p className="text-xs text-gray-400">아직 읽은 책이 없어요.</p>;
  }

  return (
    <ul className="flex flex-col gap-1">
      {recent.map(({ book, record }) => {
        const percent = getReadingPercent(
          record.lastPage,
          book.totalPages,
          !!record.finishedAt,
        );
        return (
          <li key={book.id}>
            <button
              type="button"
              role="menuitem"
              className="flex w-full items-center gap-3 rounded-md p-1.5 text-left hover:bg-gray-50"
              onClick={() => onSelectBook(book.id)}
            >
              <BookCover
                src={book.imageUrl}
                alt=""
                fallbackImage={noImgIcon}
                className="w-9 shrink-0 rounded shadow-sm"
              />
              <span className="flex min-w-0 flex-col">
                <span className="truncate text-sm text-gray-800">
                  {book.title}
                </span>
                <span className="text-xs text-gray-500">{percent}% 읽음</span>
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
};
