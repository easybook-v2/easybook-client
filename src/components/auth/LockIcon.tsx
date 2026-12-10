import { useId } from "react";

// 이지북 로고 색을 바탕으로 한 입체 자물쇠. 몸통은 위에서 아래로 짙어지고,
// 윗면에 빛이 비치며, 고리는 금속처럼 반짝이고, 바닥에 그림자가 진다.
export const LockIcon = ({ size = 24 }: { size?: number }) => {
  // 한 화면에 여러 개가 있어도 그라데이션 id 가 겹치지 않게 한다
  const uid = useId();
  const bodyId = `${uid}-body`;
  const shineId = `${uid}-shine`;
  const shackleId = `${uid}-shackle`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={bodyId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#62D6C4" />
          <stop offset="1" stopColor="#2B9786" />
        </linearGradient>
        <linearGradient id={shineId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.45" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={shackleId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E6F6F3" />
          <stop offset="0.5" stopColor="#9CCFC7" />
          <stop offset="1" stopColor="#5FA79C" />
        </linearGradient>
      </defs>

      {/* 바닥 그림자 */}
      <ellipse cx="32" cy="60.5" rx="19" ry="2.5" fill="#000" opacity="0.14" />

      {/* 고리 */}
      <path
        d="M20 30V22a12 12 0 0 1 24 0v8"
        stroke={`url(#${shackleId})`}
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      <path
        d="M23.5 29V22a8.5 8.5 0 0 1 8.5-8.5"
        stroke="#fff"
        strokeOpacity="0.7"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* 몸통: 아래쪽 두께, 면, 윗면의 빛 순서로 쌓는다 */}
      <rect x="10" y="31" width="44" height="29" rx="8" fill="#1F7C6D" />
      <rect x="10" y="28" width="44" height="29" rx="8" fill={`url(#${bodyId})`} />
      <rect x="10" y="28" width="44" height="14" rx="8" fill={`url(#${shineId})`} />

      {/* 열쇠 구멍 */}
      <circle cx="32" cy="40.5" r="4.2" fill="#1B6A5D" />
      <rect x="30" y="42" width="4" height="9" rx="2" fill="#1B6A5D" />
    </svg>
  );
};
