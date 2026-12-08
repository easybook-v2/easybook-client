import { useNavigate } from "react-router";

interface BackButtonProps {
  /** 지정하면 이 경로로 이동하고, 없으면 브라우저 기록을 한 단계 뒤로 간다. */
  to?: string;
  /** 이동 기록이 없을 때(주소로 바로 들어온 경우) 보낼 경로 */
  fallback?: string;
  className?: string;
}

export const BackButton = ({
  to,
  fallback = "/",
  className = "",
}: BackButtonProps) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (to) {
      navigate(to);
      return;
    }
    // react-router 가 기록하는 idx 가 0 이면 앞선 화면이 없다
    const hasHistory = (window.history.state?.idx ?? 0) > 0;
    if (hasHistory) navigate(-1);
    else navigate(fallback, { replace: true });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="뒤로 가기"
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-gray-700 transition hover:bg-gray-100 active:scale-95 ${className}`}
    >
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M15 5l-7 7 7 7"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
};
