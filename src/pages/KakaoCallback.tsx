import { useNavigate } from "react-router";
import { LoadingContent } from "../components";
import { useKakaoLoginCallback } from "../hooks/useKakaoLoginCallback";

// 카카오 로그인 뒤 돌아오는 화면. 처리는 useKakaoLoginCallback 이 하고, 여기서는 실패했을 때의 안내만 그린다.
export const KakaoCallback = () => {
  const navigate = useNavigate();
  const { failureMessage } = useKakaoLoginCallback();

  if (!failureMessage) return <LoadingContent />;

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
