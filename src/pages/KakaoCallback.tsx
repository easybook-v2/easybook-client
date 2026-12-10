import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { postKakaoLogin } from "../apis/postKakaoLogin";
import { LoadingContent } from "../components";
import { setAccessToken } from "../lib/auth";
import {
  consumeKakaoState,
  consumeReturnTo,
  getKakaoRedirectUri,
} from "../lib/kakaoLogin";

// 인가 코드는 한 번만 쓸 수 있다. 개발 모드(StrictMode)에서 효과가 두 번 돌아도 서버에는 한 번만 보낸다.
const attempts = new Map<string, Promise<string>>();

const attemptLogin = (code: string, state: string | null) => {
  const existing = attempts.get(code);
  if (existing) return existing;

  const attempt = (async () => {
    if (!consumeKakaoState(state)) {
      throw new Error("로그인 요청을 확인하지 못했어요. 다시 시도해 주세요.");
    }
    const result = await postKakaoLogin(code, getKakaoRedirectUri());
    setAccessToken(result.accessToken);
    return consumeReturnTo();
  })();
  attempts.set(code, attempt);
  return attempt;
};

const FAILURE_MESSAGE = "로그인하지 못했어요. 잠시 뒤에 다시 시도해 주세요.";

export const KakaoCallback = () => {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const code = params.get("code");
  const state = params.get("state");
  // 카카오 화면에서 취소하면 error=access_denied 로 돌아온다
  const hasKakaoError = params.has("error");

  useEffect(() => {
    if (hasKakaoError || !code) return;

    let isActive = true;
    attemptLogin(code, state)
      .then((returnTo) => {
        if (isActive) navigate(returnTo, { replace: true });
      })
      .catch(() => {
        if (isActive) setErrorMessage(FAILURE_MESSAGE);
      });

    return () => {
      isActive = false;
    };
  }, [code, state, hasKakaoError, navigate]);

  const failureMessage =
    errorMessage ?? (hasKakaoError || !code ? "로그인이 취소됐어요." : null);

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
