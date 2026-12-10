import { useState } from "react";
import { useNavigate } from "react-router";
import {
  BookShelf,
  CategoryTags,
  ErrorContent,
  LockedSection,
  MainHero,
  SearchBar,
  ShelfHeader,
} from "../components";
import { categories } from "../constants";
import { useAuth } from "../hooks/useAuth";
import { useGetAllBooks } from "../hooks/useGetAllBooks";
import { filterBooks } from "../lib/filterBooks";

export const Main = () => {
  const { data, error, isPending } = useGetAllBooks();
  const [showAllBooks, setShowAllBooks] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  // 책 목록은 누구나 볼 수 있지만, 로그인하기 전에는 흐리게 가려 둔다
  const { isLoginRequired } = useAuth();

  const filteredBooks = filterBooks(data ?? [], query);
  const isSearching = query.trim().length > 0;
  // 로그인 전에는 모두보기가 없다. 펼친 채로 로그아웃해도 접힌 상태로 돌아간다
  const isShowingAll = showAllBooks && !isLoginRequired;

  // 로딩 중에도 제목·검색바·카테고리는 먼저 보여주고, 책 영역만 스켈레톤으로 대신한다
  if (error) return <ErrorContent error={error} />;

  return (
    <div className="mx-auto w-full max-w-5xl bg-white px-6 pb-12 pt-8">
      <MainHero />

      <div className="mb-6">
        <SearchBar onSearch={setQuery} />
      </div>

      <CategoryTags categories={categories} />

      <div className="mb-6 mt-3">
        <ShelfHeader
          title={
            isSearching
              ? `검색 결과 (${filteredBooks.length})`
              : "월간 추천도서"
          }
          isExpanded={isShowingAll}
          isToggleDisabled={isPending || isLoginRequired}
          onToggle={() => setShowAllBooks((expanded) => !expanded)}
        />

        <LockedSection locked={isLoginRequired}>
          <BookShelf
            books={filteredBooks}
            isPending={isPending}
            showAll={isShowingAll}
            onSelect={(id) => navigate(`/detail/${id}`)}
          />
        </LockedSection>
      </div>
    </div>
  );
};
