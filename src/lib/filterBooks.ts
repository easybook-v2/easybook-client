interface SearchableBook {
  title: string;
  author: string;
}

// 제목이나 저자에 검색어가 들어 있는 책만 남긴다 (대소문자 구분 없음). 검색어가 비면 전부 남는다
export const filterBooks = <T extends SearchableBook>(
  books: readonly T[],
  query: string,
): T[] => {
  const keyword = query.toLowerCase();
  return books.filter(
    (book) =>
      book.title.toLowerCase().includes(keyword) ||
      book.author.toLowerCase().includes(keyword),
  );
};
