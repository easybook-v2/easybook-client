import { useNavigate } from "react-router";
import { useKakaoLoginCallback } from "../hooks/useKakaoLoginCallback";

// 카카오 로그인 뒤 돌아오는 화면. 처리는 useKakaoLoginCallback 이 하고, 여기서는 실패했을 때의 안내만 그린다.
export const KakaoCallback = () => {
  const navigate = useNavigate();
  const { failureMessage } = useKakaoLoginCallback();

  // 처리가 끝나면 곧바로 원래 화면(자체 스켈레톤이 있다)으로 넘어가므로, 스피너 없이 빈 화면만 둔다
  if (!failureMessage) {
    return (
      <div
        role="status"
        aria-busy="true"
        aria-label="로그인하는 중"
        className="min-h-dvh bg-white"
      />
    );
  }

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-white px-6 text-center">
      <p className="text-gray-700">{failureMessage}</p>
      <button
        className="rounded-xl bg-[#5eb5a8] px-6 py-3 text-white"
        onClick={() => navigate("/", { replace: true })}
      >
        홈으로
      </button>
    </div>
  );
};
