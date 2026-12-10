import { warmUpServer } from "./warmUp";

const STATE_KEY = "easybook:kakaoState";
const RETURN_TO_KEY = "easybook:loginReturnTo";

export const KAKAO_CALLBACK_PATH = "/auth/kakao/callback";

// REST API 키는 브라우저에 공개되는 값이다. (Client Secret 은 서버에만 둔다)
const KAKAO_CLIENT_ID = import.meta.env.VITE_KAKAO_CLIENT_ID as
  | string
  | undefined;

export const isKakaoLoginAvailable = Boolean(KAKAO_CLIENT_ID);

// 카카오 개발자 콘솔에 등록한 Redirect URI 와 글자까지 같아야 한다
export const getKakaoRedirectUri = () =>
  `${window.location.origin}${KAKAO_CALLBACK_PATH}`;

const generateState = () =>
  crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;

/**
 * 카카오 로그인 화면으로 보낸다. 끝나면 /auth/kakao/callback 으로 돌아온다.
 * 로그인 뒤에 원래 보던 화면으로 돌아가도록 지금 경로를 기억해 둔다.
 */
export const startKakaoLogin = (
  returnTo = `${window.location.pathname}${window.location.search}`,
) => {
  if (!KAKAO_CLIENT_ID) return;

  // 카카오 화면에 있는 동안 서버가 깨어나도록 먼저 깨운다. 돌아와서 로그인 요청을 보낼 때 덜 기다리게 한다
  warmUpServer();

  const state = generateState();
  try {
    sessionStorage.setItem(STATE_KEY, state);
    sessionStorage.setItem(RETURN_TO_KEY, returnTo);
  } catch {
    // 저장하지 못하면 돌아와서 state 확인에 실패해 로그인이 중단된다
  }

  const params = new URLSearchParams({
    client_id: KAKAO_CLIENT_ID,
    redirect_uri: getKakaoRedirectUri(),
    response_type: "code",
    state,
  });
  window.location.assign(`https://kauth.kakao.com/oauth/authorize?${params}`);
};

// 카카오가 돌려준 state 가 우리가 보낸 것과 같은지 확인한다 (다른 사이트가 끼어든 요청을 막는다). 한 번만 쓸 수 있다.
export const consumeKakaoState = (received: string | null): boolean => {
  try {
    const expected = sessionStorage.getItem(STATE_KEY);
    sessionStorage.removeItem(STATE_KEY);
    return Boolean(expected) && expected === received;
  } catch {
    return false;
  }
};

// 로그인 뒤 돌아갈 곳. 우리 사이트 안의 경로만 허용한다 (//example.com 같은 값은 거른다)
export const consumeReturnTo = (): string => {
  try {
    const value = sessionStorage.getItem(RETURN_TO_KEY);
    sessionStorage.removeItem(RETURN_TO_KEY);
    return value && value.startsWith("/") && !value.startsWith("//")
      ? value
      : "/";
  } catch {
    return "/";
  }
};
