import { useNavigate } from "react-router";
import { ezbookLogo, myIcon } from "../assets";
import { useAuth } from "../hooks/useAuth";
import { AuthMenu } from "./auth";

export const Header = () => {
  const navigate = useNavigate();
  const { isLoggedIn, user, logout } = useAuth();
  return (
    <header className="sticky top-0 z-30 h-[var(--header-height)] border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-full w-full max-w-5xl items-center justify-between px-6">
        {/* 로고 */}
        <div className="flex items-center">
          <img src={ezbookLogo} onClick={() => navigate("/")} />
        </div>

        {/* 우측: 로그인 영역과 내 책 */}
        <div className="flex items-center gap-4">
          <AuthMenu isLoggedIn={isLoggedIn} user={user} onLogout={logout} />
          {/* 내 책은 로그인한 사용자의 것이라, 로그인했을 때만 보인다 */}
          {isLoggedIn && (
            <img src={myIcon} onClick={() => navigate("/mybooks")} />
          )}
        </div>
      </div>
    </header>
  );
};
