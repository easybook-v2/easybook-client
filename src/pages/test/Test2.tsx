import { useEffect } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import type { IAssessmentResult } from "../../apis/postWordAssessment";
import Button from "../../components/Button";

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
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-lg text-center">
        <p className="text-lg font-semibold text-gray-700 tracking-tight">
          분석이 완료되었습니다
        </p>
        <div className="mt-4 h-1 w-16 bg-emerald-400 mx-auto rounded-full" />
        <p className="mt-8 text-sm text-gray-400">나에게 맞는 난이도</p>
        <p className="mt-2 text-3xl font-bold text-gray-900">
          {result.estimated_level_name}
        </p>
        <p className="mt-4 text-base break-keep text-gray-500">
          {result.explanation}
        </p>
        <div className="mt-10">
          <Button onClick={handleStart}>이 난이도로 읽기</Button>
        </div>
      </div>
    </div>
  );
};
