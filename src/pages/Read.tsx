import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useGetRead } from "../model/useGetRead";
import { useGetBook } from "../model/useGetBook";
import {
  BackButton,
  LevelPanel,
  ReadContent,
} from "../components";
import { useLevelPanelVisibility, usePageSwipe } from "../hooks";
import {
  DEFAULT_READING_LEVEL,
  getSavedReadingLevel,
} from "../lib/readingLevel";
import { recordReadingStart } from "../lib/readingHistory";

export default function Read() {
  const { id, page } = useParams<{ id: string; page: string }>();
  // 레벨 테스트 결과가 있으면 그 난이도로 시작한다
  const [recommendedLevel] = useState<number | null>(getSavedReadingLevel);
  const [level, setLevel] = useState<number>(
    recommendedLevel ?? DEFAULT_READING_LEVEL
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

  return (
    <div className="h-[calc(100dvh-var(--header-height))] w-full overflow-hidden">
      <div
        className={`bg-[#d7efe9] h-full flex flex-col p-6 md:p-8 transition-transform duration-200 ${
          swipeDirection === "left" ? "animate-slideOutLeft" : ""
        } ${swipeDirection === "right" ? "animate-slideOutRight" : ""}`}
      >
        {/* 뒤로 가기는 제목 줄 옆에 겹쳐 두어 제목이 위로 올라오게 한다 */}
        <div className="relative mx-auto flex min-h-0 w-full max-w-2xl flex-1 flex-col">
          {/* 쪽 이동이 기록에 쌓이므로 책 상세로 바로 돌아간다 */}
          <BackButton
            to={`/detail/${id}`}
            className="absolute -left-2 -top-3 z-10"
          />
          <ReadContent
            title={data?.title}
            author={book?.author}
            content={data?.content}
            page={data?.page}
            totalPage={data?.totalPage}
            onScrollDirection={handleScrollDirection}
          />
        </div>

        <LevelPanel
          isVisible={isLevelPanelVisible}
          level={level}
          recommendedLevel={recommendedLevel}
          onLevelChange={setLevel}
        />
      </div>
    </div>
  );
}
