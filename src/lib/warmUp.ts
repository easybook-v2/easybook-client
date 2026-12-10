const API_BASE_URL = import.meta.env.VITE_API_BASE_URL as string | undefined;

let hasWarmedUp = false;

/**
 * 서버를 미리 깨운다. 서버가 유휴 상태로 잠들어 있으면 첫 요청이 오래 걸리므로,
 * 사용자가 로그인 등으로 서버를 쓰기 전에 가벼운 요청을 한 번 보내 둔다.
 * 응답은 쓰지 않고 실패해도 무시한다. 페이지를 열어 둔 동안 한 번만 보낸다.
 */
export const warmUpServer = () => {
  if (hasWarmedUp || !API_BASE_URL) return;
  hasWarmedUp = true;
  // keepalive: 카카오 로그인 화면으로 이동해도 요청이 취소되지 않게 한다
  fetch(`${API_BASE_URL}/books`, { mode: "no-cors", keepalive: true }).catch(
    () => undefined,
  );
};
