import { useCallback, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useGetRead } from "../model/useGetRead";
import { useGetBook } from "../model/useGetBook";
import { LevelPanel, PageTopBar, ReadContent, ReadTitle } from "../components";
import { useLevelPanelVisibility, usePageSwipe } from "../hooks";
import {
  DEFAULT_READING_LEVEL,
  getSavedReadingLevel,
} from "../lib/readingLevel";
import {
  getReadingPercent,
  recordReadingFinish,
  recordReadingPage,
  recordReadingStart,
} from "../lib/readingHistory";

export default function Read() {
  const { id, page } = useParams<{ id: string; page: string }>();
  // 레벨 테스트 결과가 있으면 그 난이도로 시작한다
  const [recommendedLevel] = useState<number | null>(getSavedReadingLevel);
  const [level, setLevel] = useState<number>(
    recommendedLevel ?? DEFAULT_READING_LEVEL,
  );

  const { data } = useGetRead(Number(page), level, id);
  const { data: book } = useGetBook(id);

  const swipeDirection = usePageSwipe(id, page, data?.totalPage);
  const { isVisible: isLevelPanelVisible, handleScrollDirection } =
    useLevelPanelVisibility(page);

  // 내 책 목록에 "읽은 책"으로 남긴다 (이미 있으면 처음 시작한 시각 유지)
  useEffect(() => {
    recordReadingStart(Number(id));
  }, [id]);

  // 지금 보이는 데이터가 요청한 쪽일 때만 믿는다 (쪽을 넘기는 중에는 이전 쪽일 수 있다)
  const currentPage = data?.page === Number(page) ? data.page : undefined;
  const isLastPage =
    currentPage !== undefined && currentPage === data?.totalPage;

  useEffect(() => {
    if (currentPage !== undefined) recordReadingPage(Number(id), currentPage);
  }, [id, currentPage]);

  // 마지막 장의 본문 끝까지 내려가면 "다 읽음". 그 쪽에서는 100% 로 보여준다
  const [finishedPage, setFinishedPage] = useState<number | null>(null);
  const handleReachEnd = useCallback(() => {
    recordReadingFinish(Number(id));
    setFinishedPage(Number(page));
  }, [id, page]);
  const isFinishedNow = isLastPage && finishedPage === currentPage;

  return (
    <div className="h-[calc(100dvh-var(--header-height))] w-full overflow-hidden">
      <div
        className={`bg-[#d7efe9] h-full flex flex-col pb-6 transition-transform duration-200 ${
          swipeDirection === "left" ? "animate-slideOutLeft" : ""
        } ${swipeDirection === "right" ? "animate-slideOutRight" : ""}`}
      >
        {/* 단어 선택/쪽 이동은 기록에 쌓지 않으므로 뒤로 가면 책 상세로 돌아간다 */}
        <PageTopBar backFallback={`/detail/${id}`} className="mb-6">
          <ReadTitle
            title={data?.title}
            author={book?.author}
            page={data?.page}
            totalPage={data?.totalPage}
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
