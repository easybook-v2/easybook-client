interface SpinnerProps {
  /** 한 변 길이(px) */
  size?: number;
  /** 색은 currentColor 를 따른다. 바꾸려면 text-* 클래스를 넘긴다 (기본 text-teal-500) */
  className?: string;
}

// 계속 돌아가는 로딩 아이콘
export const Spinner = ({
  size = 40,
  className = "text-teal-500",
}: SpinnerProps) => (
  <svg
    role="status"
    aria-label="불러오는 중"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    className={`animate-spin ${className}`}
  >
    <circle
      cx="12"
      cy="12"
      r="9"
      stroke="currentColor"
      strokeWidth="3"
      className="opacity-20"
    />
    <path
      d="M21 12a9 9 0 0 0-9-9"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
    />
  </svg>
);
