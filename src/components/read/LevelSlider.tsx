import { memo, useCallback, useEffect, useState } from "react";
import { MAX_READING_LEVEL, MIN_READING_LEVEL } from "../../lib/readingLevel";

interface LevelSliderProps {
  value: number;
  onCommit: (next: number) => void;
}

// 드래그를 끝낸 시점에 난이도를 확정하는 슬라이더
export const LevelSlider = memo(function LevelSlider({
  value,
  onCommit,
}: LevelSliderProps) {
  const [temp, setTemp] = useState<number>(value);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    setTemp(value);
  }, [value]);

  const commit = useCallback(() => {
    setIsDragging(false);
    const clamped = Math.min(
      MAX_READING_LEVEL,
      Math.max(MIN_READING_LEVEL, temp)
    );
    if (clamped !== value) onCommit(clamped);
  }, [temp, value, onCommit]);

  return (
    <div className="relative">
      <input
        type="range"
        min={MIN_READING_LEVEL}
        max={MAX_READING_LEVEL}
        value={temp}
        onChange={(e) => setTemp(Number(e.target.value))}
        onMouseDown={() => setIsDragging(true)}
        onMouseUp={commit}
        onTouchStart={(e) => {
          e.stopPropagation();
          setIsDragging(true);
        }}
        onTouchMove={(e) => e.stopPropagation()}
        onTouchEnd={(e) => {
          e.stopPropagation();
          commit();
        }}
        className={`range w-full accent-[#5eb5a8] transition-all ${
          isDragging ? "scale-105" : ""
        }`}
        aria-label="난이도 조절"
      />
      <div className="flex justify-between mt-2 px-1">
        {[1, 2, 3, 4, 5].map((lvl) => (
          <div
            key={lvl}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              temp >= lvl ? "bg-[#5eb5a8] scale-110" : "bg-slate-300"
            }`}
          />
        ))}
      </div>
    </div>
  );
});
