import { useNavigate } from "react-router";
import { useDelayedFlag, useKakaoLoginCallback } from "../hooks";

// 로그인이 이 시간보다 오래 걸릴 때만 안내를 보여준다 (금방 끝나면 깜빡이지 않게)
const SHOW_HINT_DELAY_MS = 800;
// 서버가 잠들어 있을 때를 알려 주는 시간
const SHOW_SLOW_HINT_DELAY_MS = 4000;

// 카카오 로그인 뒤 돌아오는 화면. 처리는 useKakaoLoginCallback 이 하고, 여기서는 기다리는 동안의 안내와 실패했을 때의 안내만 그린다.
export const KakaoCallback = () => {
  const navigate = useNavigate();
  const { failureMessage } = useKakaoLoginCallback();

  const isWaiting = !failureMessage;
  const showHint = useDelayedFlag(isWaiting, SHOW_HINT_DELAY_MS);
  const showSlowHint = useDelayedFlag(isWaiting, SHOW_SLOW_HINT_DELAY_MS);

  if (isWaiting) {
    return (
      <div
        role="status"
        aria-busy="true"
        aria-label="로그인하는 중"
        className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-white px-6 text-center"
      >
        {showHint && (
          <>
            <div
              className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-[#5eb5a8]"
              aria-hidden="true"
            />
            <p className="text-gray-700">로그인하는 중이에요.</p>
            {showSlowHint && (
              <p className="text-sm text-gray-500">
                서버가 잠들어 있으면 최대 1~2분 걸릴 수 있어요. 잠시만 기다려
                주세요.
              </p>
            )}
          </>
        )}
      </div>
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
