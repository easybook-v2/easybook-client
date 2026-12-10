import type { ReactNode } from "react";
import { startKakaoLogin } from "../../lib/kakaoLogin";
import { LockBadge } from "./LockBadge";

interface LockedSectionProps {
  // 로그인이 필요해서 잠겨 있으면 안쪽을 통째로 흐리게 하고 가운데에 자물쇠를 둔다
  locked: boolean;
  children: ReactNode;
}

export const LockedSection = ({ locked, children }: LockedSectionProps) => {
  if (!locked) return <>{children}</>;

  return (
    <div className="relative overflow-hidden">
      {/* inert: 눌러지거나 키보드로 열리지 않고, 화면 읽기 프로그램에도 읽히지 않는다 */}
      <div
        inert
        aria-hidden="true"
        className="pointer-events-none select-none blur-md"
      >
        {children}
      </div>
      <button
        type="button"
        className="absolute inset-0 flex cursor-pointer items-center justify-center"
        onClick={() => startKakaoLogin()}
      >
        <LockBadge />
      </button>
    </div>
  );
};
