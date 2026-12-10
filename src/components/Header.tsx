import { useNavigate } from "react-router";
import { ezbookLogo, myIcon } from "../assets";
import { useAuth } from "../hooks/useAuth";
import { isKakaoLoginAvailable, startKakaoLogin } from "../lib/kakaoLogin";

// 카카오 로그인 버튼의 말풍선 심볼 (카카오 브랜드 가이드의 검은색 심볼)
const KakaoSymbol = () => (
  <svg width="14" height="14" viewBox="0 0 18 18" aria-hidden="true">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M9 1C4.58 1 1 3.79 1 7.21c0 2.17 1.45 4.08 3.64 5.18l-.93 3.41c-.08.3.26.54.52.37l4.06-2.69c.23.02.47.03.71.03 4.42 0 8-2.79 8-6.31S13.42 1 9 1z"
      fill="#000"
    />
  </svg>
);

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
                className="flex items-center gap-1.5 rounded-md bg-[#FEE500] px-2.5 py-1.5 text-xs font-medium text-black/85"
                onClick={() => startKakaoLogin()}
              >
                <KakaoSymbol />
                카카오 로그인
              </button>
            )
          )}
          {/* 내 책은 로그인한 사용자의 것이라, 로그인했을 때만 보인다 */}
          {isLoggedIn && (
            <img src={myIcon} onClick={() => navigate("/mybooks")} />
          )}
        </div>
      </div>
    </header>
  );
};
