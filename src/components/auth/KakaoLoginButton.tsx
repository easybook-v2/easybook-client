import { isKakaoLoginAvailable, startKakaoLogin } from "../../lib/kakaoLogin";
import { KakaoSymbol } from "./KakaoSymbol";

// 카카오 키가 설정되지 않은 환경(VITE_KAKAO_CLIENT_ID 없음)에서는 보이지 않는다
export const KakaoLoginButton = () => {
  if (!isKakaoLoginAvailable) return null;

  return (
    <button
      className="flex items-center gap-1.5 rounded-md bg-[#FEE500] px-2.5 py-1.5 text-xs font-medium text-black/85"
      onClick={() => startKakaoLogin()}
    >
      <KakaoSymbol />
      카카오 로그인
    </button>
  );
};
