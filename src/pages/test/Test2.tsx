import { useEffect } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import type { IAssessmentResult } from "../../apis/postWordAssessment";
import Button from "../../components/Button";

const LEVEL_COUNT = 5;
const LEVELS = Array.from({ length: LEVEL_COUNT }, (_, i) => i + 1);

// 난이도 단계 게이지: 추천 레벨까지 채운다
const LevelGauge = ({ level }: { level: number }) => (
  <div
    role="img"
    aria-label={`${LEVEL_COUNT}단계 중 ${level}단계`}
    className="mt-6"
  >
    <div className="flex gap-1.5">
      {LEVELS.map((step) => (
        <div
          key={step}
          className={`h-2 flex-1 rounded-full ${
            step <= level ? "bg-teal-500" : "bg-gray-200"
          }`}
        />
      ))}
    </div>
    <div className="mt-2 flex justify-between text-xs text-gray-400">
      <span>쉬움</span>
      <span>어려움</span>
    </div>
  </div>
);

export const Test2 = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const result = useLocation().state as IAssessmentResult | null;

  // 새로고침 등으로 결과가 없으면 바로 읽기로 보낸다
  useEffect(() => {
    if (!result && id) {
      navigate(`/read/${id}/1`, { replace: true });
    }
  }, [navigate, id, result]);

  const handleStart = () => {
    if (id) {
      navigate(`/read/${id}/1`, { replace: true });
    }
  };

  if (!result) return null;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-5 py-10">
      <div className="animate-fadeIn w-full max-w-md text-center">
        {/* 완료 표시 */}
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-teal-50 ring-8 ring-teal-50/60">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-teal-500 shadow-lg shadow-teal-500/30">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={3}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="h-7 w-7 text-white"
            >
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </div>
        </div>
        <h1 className="font-hsjandari mt-6 text-2xl text-gray-900">
          분석이 완료되었습니다
        </h1>

        {/* 결과 카드 */}
        <div className="mt-8 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5">
          <p className="text-sm text-gray-400">나에게 맞는 난이도</p>
          <p className="mt-3 inline-block rounded-full bg-teal-50 px-3 py-1 text-sm font-semibold text-teal-600">
            {result.estimated_level} / {LEVEL_COUNT}단계
          </p>
          <p className="font-hsjandari mt-3 text-3xl leading-snug break-keep text-gray-900">
            {result.estimated_level_name}
          </p>
          <LevelGauge level={result.estimated_level} />
          <p className="mt-6 rounded-2xl bg-gray-50 px-4 py-3 text-sm leading-relaxed break-keep text-gray-500">
            {result.explanation}
          </p>
        </div>

        <div className="mt-8">
          <Button onClick={handleStart}>이 난이도로 읽기</Button>
        </div>
      </div>
    </div>
  );
};
