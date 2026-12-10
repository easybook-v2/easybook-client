import { useEffect, useState } from "react";
import { useGetBook } from "../model/useGetBook";
import {
  DEFAULT_READING_LEVEL,
  getSavedReadingLevel,
  isValidReadingLevel,
} from "../lib/readingLevel";
import { useAuth } from "./useAuth";

/**
 * 책을 열 때 어떤 난이도로 시작할지 정한다. 앞에 있는 것이 우선이다.
 * 1. 이 책을 마지막으로 읽던 난이도 (서버, 로그인했을 때)
 * 2. 내 읽기 난이도 (서버, 로그인했을 때) 또는 이 브라우저의 레벨 테스트 결과
 * 3. 원문
 * 로그인했으면 서버 값을 받을 때까지 level 은 null 이다 (먼저 다른 난이도로 본문을 받아 AI 변환을 낭비하지 않게).
 * 한 번 정해지면 이 화면에 있는 동안은 바뀌지 않는다.
 */
export const useInitialReadingLevel = (bookId?: string) => {
  const { isLoggedIn, user, isUserLoading } = useAuth();
  const {
    data: book,
    isPending: isBookPending,
    isFetching: isBookFetching,
  } = useGetBook(bookId);
  // 이 화면에 들어온 시점의 이 브라우저 값. 읽는 중에 바뀌어도 시작 난이도는 흔들리지 않는다
  const [localLevel] = useState(getSavedReadingLevel);

  const serverUserLevel = isValidReadingLevel(user?.readingLevel)
    ? user.readingLevel
    : null;
  const bookLevel = isValidReadingLevel(book?.currentReadingLevel)
    ? book.currentReadingLevel
    : null;

  // 캐시에 있던 책 정보는 마지막 읽은 난이도가 낡았을 수 있어, 새로 받은 것을 기다린다
  const isWaiting =
    isLoggedIn && (isUserLoading || isBookPending || isBookFetching);
  const candidate = isWaiting
    ? null
    : (bookLevel ?? serverUserLevel ?? localLevel ?? DEFAULT_READING_LEVEL);

  const [decidedLevel, setDecidedLevel] = useState<number | null>(null);
  useEffect(() => {
    if (decidedLevel === null && candidate !== null) setDecidedLevel(candidate);
  }, [decidedLevel, candidate]);

  return {
    level: decidedLevel ?? candidate,
    // 레벨 테스트로 정해진 내 난이도. 슬라이더 옆의 "추천 N단계"에 쓴다
    recommendedLevel: serverUserLevel ?? localLevel,
  };
};
