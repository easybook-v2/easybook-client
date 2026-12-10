import { useNavigate } from "react-router";
import { ezbookLogo } from "../assets";
import { useAuth } from "../hooks/useAuth";
import { AuthMenu } from "./auth";

export const Header = () => {
  const navigate = useNavigate();
  const { isLoggedIn, user, logout } = useAuth();
  // 읽은 기록은 서버에 계정별로 남으니, MY 아이콘은 로그인한 사용자의 메뉴(UserMenu)에만 있다
  return (
    <header className="sticky top-0 z-30 h-[var(--header-height)] border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-full w-full max-w-5xl items-center justify-between px-6">
        {/* 로고 */}
        <div className="flex items-center">
          <img src={ezbookLogo} onClick={() => navigate("/")} />
        </div>

        {/* 우측: 로그인 영역 */}
        <div className="flex items-center gap-4">
          <AuthMenu isLoggedIn={isLoggedIn} user={user} onLogout={logout} />
        </div>
      </div>
    </header>
  );
};
