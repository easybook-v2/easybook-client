import { memo, useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent } from "react";
import { MAX_READING_LEVEL, MIN_READING_LEVEL } from "../../lib/readingLevel";

interface LevelSliderProps {
  value: number;
  onCommit: (next: number) => void;
}

const LEVELS = Array.from(
  { length: MAX_READING_LEVEL - MIN_READING_LEVEL + 1 },
  (_, i) => MIN_READING_LEVEL + i,
);

// 손을 뗀 뒤 가장 가까운 단계로 끌려가는 데 걸리는 시간
const SNAP_DURATION_MS = 200;

const clampLevel = (level: number) =>
  Math.min(MAX_READING_LEVEL, Math.max(MIN_READING_LEVEL, level));

const easeOutCubic = (progress: number) => 1 - (1 - progress) ** 3;

// 드래그 중에는 손가락을 따라 연속으로 움직이고,
// 손을 떼면 가까운 단계로 부드럽게 맞춰진 뒤 난이도를 확정하는 슬라이더
export const LevelSlider = memo(function LevelSlider({
  value,
  onCommit,
}: LevelSliderProps) {
  const [position, setPosition] = useState<number>(value);
  const frameRef = useRef<number | null>(null);
  // 맞춰지는 애니메이션이 끝나는 순간의 최신 난이도 (그 사이 밖에서 바뀌었을 수 있다)
  const valueRef = useRef(value);
  valueRef.current = value;

  const stopSnapping = useCallback(() => {
    if (frameRef.current === null) return;
    cancelAnimationFrame(frameRef.current);
    frameRef.current = null;
  }, []);

  // 밖에서 난이도가 바뀌면 따라가되, 맞춰지는 중에는 애니메이션이 끝나도록 둔다
  useEffect(() => {
    if (frameRef.current === null) setPosition(value);
  }, [value]);

  useEffect(() => stopSnapping, [stopSnapping]);

  const snapTo = useCallback(
    (from: number, to: number) => {
      stopSnapping();
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      if (prefersReducedMotion || from === to) {
        setPosition(to);
        return;
      }
      const startedAt = performance.now();
      const tick = (now: number) => {
        const progress = Math.min(1, (now - startedAt) / SNAP_DURATION_MS);
        setPosition(from + (to - from) * easeOutCubic(progress));
        if (progress < 1) {
          frameRef.current = requestAnimationFrame(tick);
          return;
        }
        frameRef.current = null;
        // 맞춰지는 동안 밖에서 난이도가 바뀌었다면(예: 원문으로 되돌림) 그 값으로 따라간다
        setPosition(valueRef.current);
      };
      frameRef.current = requestAnimationFrame(tick);
    },
    [stopSnapping],
  );

  // 현재 위치에서 가장 가까운 단계로 맞추고, 바뀌었다면 확정한다
  const settle = useCallback(
    (from: number) => {
      const target = clampLevel(Math.round(from));
      snapTo(from, target);
      if (target !== value) onCommit(target);
    },
    [snapTo, value, onCommit],
  );

  // 연속 값(step="any")에서는 방향키 이동 폭이 모호해서 한 단계씩 직접 처리한다
  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    const moves: Record<string, number> = {
      ArrowLeft: -1,
      ArrowDown: -1,
      ArrowRight: 1,
      ArrowUp: 1,
    };
    const base = clampLevel(Math.round(position));
    let next: number | undefined;
    if (event.key in moves) next = clampLevel(base + moves[event.key]);
    else if (event.key === "Home") next = MIN_READING_LEVEL;
    else if (event.key === "End") next = MAX_READING_LEVEL;
    if (next === undefined) return;
    event.preventDefault();
    settle(next === base ? position : next);
  };

  const selectedLevel = clampLevel(Math.round(position));
  const progress =
    (position - MIN_READING_LEVEL) / (MAX_READING_LEVEL - MIN_READING_LEVEL);

  return (
    <div className="relative">
      <input
        type="range"
        min={MIN_READING_LEVEL}
        max={MAX_READING_LEVEL}
        step="any"
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        onPointerDown={stopSnapping}
        onPointerUp={() => settle(position)}
        onPointerCancel={() => settle(position)}
        onKeyDown={handleKeyDown}
        // 페이지 넘기기 스와이프가 슬라이더 조작과 겹치지 않게 막는다
        onTouchStart={(e) => e.stopPropagation()}
        onTouchMove={(e) => e.stopPropagation()}
        onTouchEnd={(e) => e.stopPropagation()}
        className="level-range w-full"
        style={{ "--progress": progress } as CSSProperties}
        aria-label="난이도 조절"
        aria-valuetext={`${selectedLevel}단계`}
      />
      <div className="mt-1 flex justify-between px-[7px]">
        {LEVELS.map((level) => (
          <div
            key={level}
            className={`h-2 w-2 rounded-full transition-all duration-300 ${
              selectedLevel >= level ? "scale-110 bg-[#5eb5a8]" : "bg-slate-300"
            }`}
          />
        ))}
      </div>
    </div>
  );
});
