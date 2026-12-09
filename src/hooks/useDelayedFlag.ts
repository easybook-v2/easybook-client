import { useEffect, useState } from "react";

/**
 * active 가 delayMs 동안 계속 true 일 때만 true 가 된다.
 * 금방 끝나는 로딩에는 안내 문구가 깜빡이지 않고, 오래 걸릴 때만 나타나게 할 때 쓴다.
 */
export const useDelayedFlag = (active: boolean, delayMs: number) => {
  const [elapsed, setElapsed] = useState(false);

  useEffect(() => {
    if (!active) {
      setElapsed(false);
      return;
    }
    const timer = window.setTimeout(() => setElapsed(true), delayMs);
    return () => window.clearTimeout(timer);
  }, [active, delayMs]);

  return active && elapsed;
};
