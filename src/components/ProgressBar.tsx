interface ProgressBarProps {
  /** 0~100 */
  percent: number;
  /** 접근성용 이름 */
  label?: string;
  className?: string;
}

// 가로 진행률 바
export const ProgressBar = ({
  percent,
  label = "읽은 정도",
  className = "",
}: ProgressBarProps) => {
  const value = Math.min(100, Math.max(0, Math.round(percent)));

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={value}
      className={`h-1.5 w-full overflow-hidden rounded-full bg-black/10 ${className}`}
    >
      <div
        className="h-full rounded-full bg-teal-500 transition-[width] duration-300 ease-out"
        style={{ width: `${value}%` }}
      />
    </div>
  );
};
