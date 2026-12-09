import { LevelSlider } from "./LevelSlider";

interface LevelPanelProps {
  /** false 이면 접혀서 읽을 공간이 넓어진다 */
  isVisible: boolean;
  level: number;
  /** 레벨 테스트로 받은 추천 단계. 없으면 표시하지 않는다 */
  recommendedLevel: number | null;
  onLevelChange: (next: number) => void;
}

// 난이도 조절 영역. 접힐 때는 높이와 투명도가 함께 줄어든다
export const LevelPanel = ({
  isVisible,
  level,
  recommendedLevel,
  onLevelChange,
}: LevelPanelProps) => {
  return (
    <div
      inert={!isVisible}
      className={`mx-auto mt-auto grid w-full max-w-2xl transition-[grid-template-rows,opacity] duration-300 ease-out ${
        isVisible ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
      }`}
    >
      <div className="-mx-2 min-h-0 overflow-hidden px-2">
        <div className="mt-3 border-t border-slate-300/60 pt-6">
          <div className="space-y-3">
            <div className="flex items-baseline justify-between">
              <div className="text-lg font-semibold text-slate-800">난이도</div>
              {recommendedLevel !== null && (
                <span className="text-sm text-slate-600">
                  추천 {recommendedLevel}단계
                </span>
              )}
            </div>
            <div className="flex items-center justify-between text-sm text-slate-700">
              <span>쉬움</span>
              <span>어려움</span>
            </div>
            <LevelSlider value={level} onCommit={onLevelChange} />
          </div>
        </div>
      </div>
    </div>
  );
};
