import type { ReactNode } from "react";
import { BackButton } from "./BackButton";

interface PageTopBarProps {
  /** 주소로 바로 들어와 이전 화면이 없을 때 뒤로 가기가 보낼 경로 (기본 "/") */
  backFallback?: string;
  /** 뒤로 가기 버튼 오른쪽, 같은 줄에 놓을 제목 */
  children?: ReactNode;
  className?: string;
}

/**
 * 모든 페이지 맨 위에 공통으로 쓰는 줄.
 * 헤더와 같은 너비/여백이라 뒤로 가기 아이콘이 항상 헤더 로고와 같은 선에 놓인다.
 */
export const PageTopBar = ({
  backFallback,
  children,
  className = "",
}: PageTopBarProps) => (
  <div
    className={`mx-auto flex w-full max-w-5xl items-start gap-1 px-6 pt-4 ${className}`}
  >
    <BackButton fallback={backFallback} className="-ml-2" />
    {children && <div className="min-w-0 flex-1">{children}</div>}
  </div>
);
