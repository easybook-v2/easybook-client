import { useNavigate } from "react-router";
import { ezbookLogo, myIcon } from "../assets";
import { useAuth } from "../hooks/useAuth";
import { isKakaoLoginAvailable } from "../lib/kakaoLogin";
import { AuthMenu } from "./auth";

export const Header = () => {
  const navigate = useNavigate();
  const { isLoggedIn, user, logout } = useAuth();
  // 내 책은 로그인한 사용자의 것이라 로그인했을 때만 보인다.
  // 다만 로그인을 쓸 수 없는 환경(카카오 키 없음)에서는 로그인할 방법이 없으니 그대로 보인다.
  const showMyBooks = isLoggedIn || !isKakaoLoginAvailable;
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
          {showMyBooks && (
            <img src={myIcon} onClick={() => navigate("/mybooks")} />
          )}
        </div>
      </div>
    </header>
  );
};
