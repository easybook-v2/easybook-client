import { useCallback, useEffect, useRef, useState } from "react";

// 안내 문구를 읽을 수 있을 만큼 (두 문장 정도) 보여 준다
export const TOAST_DURATION_MS = 5000;

/** 토스트 문구 상태. 띄우면 일정 시간 뒤 저절로 사라지고, 새로 띄우면 시간이 다시 시작된다. */
export const useToast = () => {
  const [message, setMessage] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current === null) return;
    window.clearTimeout(timerRef.current);
    timerRef.current = null;
  }, []);

  const dismiss = useCallback(() => {
    clearTimer();
    setMessage(null);
  }, [clearTimer]);

  const show = useCallback(
    (next: string) => {
      clearTimer();
      setMessage(next);
      timerRef.current = window.setTimeout(() => {
        timerRef.current = null;
        setMessage(null);
      }, TOAST_DURATION_MS);
    },
    [clearTimer],
  );

  useEffect(() => clearTimer, [clearTimer]);

  return { message, show, dismiss };
};
