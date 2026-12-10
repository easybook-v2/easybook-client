import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { postKakaoLogin } from "../apis/postKakaoLogin";
import { setAccessToken } from "../lib/auth";
import {
  consumeKakaoState,
  consumeReturnTo,
  getKakaoRedirectUri,
} from "../lib/kakaoLogin";

const FAILURE_MESSAGE = "로그인하지 못했어요. 잠시 뒤에 다시 시도해 주세요.";
const CANCELED_MESSAGE = "로그인이 취소됐어요.";

// 인가 코드는 한 번만 쓸 수 있다. 개발 모드(StrictMode)에서 효과가 두 번 돌아도 서버에는 한 번만 보낸다.
const attempts = new Map<string, Promise<string>>();

// state 를 확인하고 → 서버에 코드를 보내 토큰을 받아 저장하고 → 돌아갈 곳을 알려 준다
const attemptLogin = (code: string, state: string | null) => {
  const existing = attempts.get(code);
  if (existing) return existing;

  const attempt = (async () => {
    if (!consumeKakaoState(state)) {
      throw new Error("state 가 맞지 않습니다.");
    }
    const result = await postKakaoLogin(code, getKakaoRedirectUri());
    setAccessToken(result.accessToken);
    return consumeReturnTo();
  })();
  attempts.set(code, attempt);
  return attempt;
};

/**
 * 카카오 로그인 뒤 돌아온 주소(/auth/kakao/callback?code=...&state=...)를 처리한다.
 * 성공하면 원래 보던 화면으로 보내고, 실패하거나 취소했으면 사용자에게 보여 줄 문구(failureMessage)를 돌려준다.
 */
export const useKakaoLoginCallback = () => {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [hasFailed, setHasFailed] = useState(false);

  const code = params.get("code");
  const state = params.get("state");
  // 카카오 화면에서 취소하면 error=access_denied 로 돌아온다
  const isCanceled = params.has("error") || !code;

  useEffect(() => {
    if (isCanceled || !code) return;

    let isActive = true;
    attemptLogin(code, state)
      .then((returnTo) => {
        if (isActive) navigate(returnTo, { replace: true });
      })
      .catch(() => {
        if (isActive) setHasFailed(true);
      });

    return () => {
      isActive = false;
    };
  }, [code, state, isCanceled, navigate]);

  const failureMessage = isCanceled
    ? CANCELED_MESSAGE
    : hasFailed
      ? FAILURE_MESSAGE
      : null;

  return { failureMessage };
};
