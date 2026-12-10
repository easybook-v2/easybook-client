import { useNavigate } from "react-router";
import { ezbookLogo, myIcon } from "../assets";
import { useAuth } from "../hooks/useAuth";
import { isKakaoLoginAvailable, startKakaoLogin } from "../lib/kakaoLogin";

export const Header = () => {
  const navigate = useNavigate();
  const { isLoggedIn, user, logout } = useAuth();
  return (
    <header className="sticky top-0 z-30 h-[var(--header-height)] border-b border-gray-200 bg-white">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-4">
        {/* 로고 */}
        <div className="flex items-center">
          <img src={ezbookLogo} onClick={() => navigate("/")} />
        </div>

        {/* 우측 아이콘들 */}
        <div className="flex items-center gap-4">
          {isLoggedIn ? (
            <div className="flex items-center gap-2 text-sm text-gray-600">
              {user && <span className="max-w-24 truncate">{user.nickname}</span>}
              <button className="text-gray-400 underline" onClick={logout}>
                로그아웃
              </button>
            </div>
          ) : (
            isKakaoLoginAvailable && (
              <button
                className="rounded-lg bg-[#FEE500] px-3 py-1.5 text-sm font-medium text-black/85"
                onClick={() => startKakaoLogin()}
              >
                카카오 로그인
              </button>
            )
          )}
          <img src={myIcon} onClick={() => navigate("/mybooks")} />
        </div>
      </div>
    </header>
  );
};
