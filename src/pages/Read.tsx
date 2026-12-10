import { useCallback, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import { prefetchRead, readQueryKey, useGetRead } from "../model/useGetRead";
import type { BookType } from "../model/useGetRead";
import { useGetBook } from "../model/useGetBook";
import {
  LevelPanel,
  PageTopBar,
  ReadContent,
  ReadTitle,
  Toast,
} from "../components";
import {
  useDelayedFlag,
  useLevelPanelVisibility,
  usePageSwipe,
  useToast,
} from "../hooks";
import {
  DEFAULT_READING_LEVEL,
  MAX_READING_LEVEL,
  getSavedReadingLevel,
} from "../lib/readingLevel";
import { getFallbackMessage } from "../lib/readFallback";
import { useRecordProgress } from "../hooks/useRecordProgress";
import { getReadingPercent } from "../lib/readingPercent";

// 변환이 이 시간보다 오래 걸릴 때만 "변환 중" 안내를 보여준다 (저장된 글은 금방 떠서 깜빡이지 않게)
const CONVERTING_HINT_DELAY_MS = 800;
const CONVERTING_HINT = "쉬운 글로 바꾸는 중이에요. 잠시만 기다려 주세요.";
// 한 쪽에 이만큼 머물면 다음 쪽을 미리 받는다
const PREFETCH_DELAY_MS = 1500;

export default function Read() {
  const { id, page } = useParams<{ id: string; page: string }>();
  const queryClient = useQueryClient();
  const {
    message: toastMessage,
    show: showToast,
    dismiss: dismissToast,
  } = useToast();
  // 레벨 테스트 결과가 있으면 그 난이도로 시작하고, 없거나 건너뛰었으면 원문으로 시작한다
  const [recommendedLevel] = useState<number | null>(getSavedReadingLevel);
  const [level, setLevel] = useState<number>(
    recommendedLevel ?? DEFAULT_READING_LEVEL,
  );

  const { data, isPending, isError } = useGetRead(Number(page), level, id);
  const { data: book } = useGetBook(id);

  // 요청한 난이도로 못 바꿔서 원문을 받았다면(하루 한도 소진, AI 장애 등) 원문 단계로 옮기고 이유를 알린다.
  // 지금 보이는 쪽·난이도의 응답일 때만 믿는다 (넘기는 중에는 이전 응답일 수 있다)
  const fallbackReason =
    data?.page === Number(page) && data.requestedLevel === level
      ? data.fallbackReason
      : null;
  useEffect(() => {
    if (!fallbackReason || !data) return;
    // 원문 응답을 요청한 난이도의 결과로 남겨 두면, 한도가 풀린 뒤 그 난이도로 돌아와도 다시 시도하지 못한다
    queryClient.removeQueries({
      queryKey: readQueryKey(id, Number(page), level),
      exact: true,
    });
    // 받은 원문이 곧 원문 단계의 본문이므로 먼저 채워 두어 바로 보여준다 (백그라운드로 한 번 더 확인은 한다)
    queryClient.setQueryData<BookType>(
      readQueryKey(id, Number(page), MAX_READING_LEVEL),
      (existing) =>
        existing ?? {
          ...data,
          requestedLevel: MAX_READING_LEVEL,
          fallbackReason: null,
        },
    );
    setLevel(MAX_READING_LEVEL);
    showToast(getFallbackMessage(fallbackReason));
  }, [fallbackReason, data, queryClient, id, page, level, showToast]);

  const isConverting = isPending && level < MAX_READING_LEVEL;
  const showConvertingHint = useDelayedFlag(
    isConverting,
    CONVERTING_HINT_DELAY_MS,
  );

  const swipeDirection = usePageSwipe(id, page, data?.totalPage);
  const { isVisible: isLevelPanelVisible, handleScrollDirection } =
    useLevelPanelVisibility(page);

  // 지금 보이는 데이터가 요청한 쪽일 때만 믿는다 (쪽을 넘기는 중에는 이전 쪽일 수 있다)
  const currentPage = data?.page === Number(page) ? data.page : undefined;
  const isLastPage =
    currentPage !== undefined && currentPage === data?.totalPage;

  // 읽는 곳을 서버에 남긴다. 내 메뉴와 내 책에 "읽은 책"으로 나타난다 (로그인했을 때만)
  // 요청한 난이도로 못 바꿔 원문이 온 경우(fallbackReason)는 곧 원문 난이도로 옮겨지니, 그동안은 저장하지 않는다
  const { recordFinish } = useRecordProgress({
    bookId: Number(id),
    page: fallbackReason ? undefined : currentPage,
    level,
  });

  // 지금 쪽이 정상으로 떠서 잠시 머물렀다면 다음 쪽을 미리 받아 둔다 (넘길 때 스켈레톤 없이 바로 보이게).
  // 슬라이더를 넘기거나 쪽을 빠르게 넘기는 동안에는 AI 변환 한도를 쓰지 않도록, 머무는 동안만 기다렸다 요청한다
  const totalPage = data?.totalPage;
  const isCurrentFallback = Boolean(data?.fallbackReason);
  useEffect(() => {
    if (!id || currentPage === undefined || !totalPage || isCurrentFallback)
      return;
    if (currentPage >= totalPage) return;
    const timer = setTimeout(
      () => prefetchRead(queryClient, id, currentPage + 1, level),
      PREFETCH_DELAY_MS,
    );
    return () => clearTimeout(timer);
  }, [id, currentPage, totalPage, isCurrentFallback, level, queryClient]);

  // 마지막 장의 본문 끝까지 내려가면 "다 읽음". 그 쪽에서는 100% 로 보여준다
  const [finishedPage, setFinishedPage] = useState<number | null>(null);
  const handleReachEnd = useCallback(() => {
    recordFinish();
    setFinishedPage(Number(page));
  }, [recordFinish, page]);
  const isFinishedNow = isLastPage && finishedPage === currentPage;

  return (
    <div className="h-[calc(100dvh-var(--header-height))] w-full overflow-hidden">
      <Toast message={toastMessage} onDismiss={dismissToast} />
      <div
        className={`bg-[#d7efe9] h-full flex flex-col pb-6 transition-transform duration-200 ${
          swipeDirection === "left" ? "animate-slideOutLeft" : ""
        } ${swipeDirection === "right" ? "animate-slideOutRight" : ""}`}
      >
        {/* 단어 선택/쪽 이동은 기록에 쌓지 않으므로 뒤로 가면 책 상세로 돌아간다 */}
        <PageTopBar backFallback={`/detail/${id}`} className="mb-6">
          {/* 본문을 기다리는 동안에도 제목과 쪽 수가 비지 않게 책 정보와 주소의 쪽 번호로 채운다 */}
          <ReadTitle
            title={data?.title ?? book?.title}
            author={book?.author}
            page={Number(page)}
            totalPage={data?.totalPage ?? book?.totalPages}
            percent={getReadingPercent(
              currentPage,
              data?.totalPage ?? 0,
              isFinishedNow,
            )}
          />
        </PageTopBar>

        <div className="flex min-h-0 flex-1 flex-col px-6 md:px-8">
          <div className="mx-auto min-h-0 w-full max-w-2xl flex-1">
            <ReadContent
              content={data?.content}
              isError={isError}
              loadingMessage={showConvertingHint ? CONVERTING_HINT : undefined}
              onScrollDirection={handleScrollDirection}
              onReachEnd={isLastPage ? handleReachEnd : undefined}
            />
          </div>
        </div>

        <div className="px-6 md:px-8">
          <LevelPanel
            isVisible={isLevelPanelVisible}
            level={level}
            recommendedLevel={recommendedLevel}
            onLevelChange={setLevel}
          />
        </div>
      </div>
    </div>
  );
}
