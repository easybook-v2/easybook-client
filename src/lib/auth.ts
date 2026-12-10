const TOKEN_KEY = "easybook:accessToken";

const listeners = new Set<() => void>();
const notify = () => listeners.forEach((listener) => listener());

// 저장소를 못 쓰는 환경(시크릿 모드 등)이면 로그인하지 않은 것으로 본다
export const getAccessToken = (): string | null => {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
};

export const setAccessToken = (token: string) => {
  try {
    localStorage.setItem(TOKEN_KEY, token);
  } catch {
    // 저장하지 못하면 이번 방문에서만 로그인이 유지되지 않는다
  }
  notify();
};

export const clearAccessToken = () => {
  try {
    localStorage.removeItem(TOKEN_KEY);
  } catch {
    // 지울 수 없는 환경이면 처음부터 저장된 것도 없다
  }
  notify();
};

// 같은 탭의 변경(notify)과 다른 탭의 변경(storage 이벤트) 모두에 반응한다
export const subscribeAccessToken = (listener: () => void) => {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === TOKEN_KEY || event.key === null) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
};
