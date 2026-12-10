import { useCallback, useRef, useState } from "react";
import { useNavigate } from "react-router";
import { useDismiss } from "../../hooks/useDismiss";
import { LogoutIcon } from "./LogoutIcon";
import { MyIcon } from "./MyIcon";
import { RecentBooks } from "./RecentBooks";
import { UserName } from "./UserName";

interface MyMenuProps {
  // 내 정보를 아직 못 가져왔으면 이름 줄 없이 보인다
  nickname?: string;
  onLogout: () => void;
}

// MY 아이콘. 누르면 이름, 최근에 읽은 책, 로그아웃이 말풍선처럼 열린다
export const MyMenu = ({ nickname, onLogout }: MyMenuProps) => {
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  const close = useCallback(() => setIsOpen(false), []);
  useDismiss(containerRef, isOpen, close);

  const goTo = (path: string) => {
    close();
    navigate(path);
  };

  const logout = () => {
    close();
    onLogout();
  };

  return (
    <div ref={containerRef} className="relative flex items-center">
      <button
        type="button"
        aria-label="내 메뉴"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        // 열려 있는 동안은 로고 색으로 물들고 살짝 커진다
        className={`flex items-center transition-[color,scale] duration-300 ease-out motion-reduce:transition-none ${
          isOpen ? "scale-110 text-brand" : "text-[#8E9191]"
        }`}
        onClick={() => setIsOpen((open) => !open)}
      >
        <MyIcon />
      </button>

      {isOpen && (
        <div
          role="menu"
          className="absolute right-0 top-full z-40 mt-3 w-72 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg"
        >
          {nickname && (
            <div className="border-b border-gray-100 px-4 py-3">
              <UserName
                nickname={nickname}
                nameMaxWidth="max-w-48"
                className="text-sm font-semibold text-gray-800"
              />
            </div>
          )}

          <div className="px-3 py-3">
            <div className="mb-2 flex items-center justify-between px-1.5">
              <span className="text-xs text-gray-500">최근에 읽은 책</span>
              <button
                type="button"
                role="menuitem"
                className="text-xs text-teal-600"
                onClick={() => goTo("/mybooks")}
              >
                전체 보기
              </button>
            </div>
            <RecentBooks onSelectBook={(bookId) => goTo(`/detail/${bookId}`)} />
          </div>

          <button
            type="button"
            role="menuitem"
            className="flex w-full items-center gap-2 border-t border-gray-100 px-4 py-3 text-sm text-gray-500 hover:bg-gray-50"
            onClick={logout}
          >
            <LogoutIcon />
            로그아웃
          </button>
        </div>
      )}
    </div>
  );
};
