import type { IAuthUser } from "../../apis/postKakaoLogin";
import { KakaoLoginButton } from "./KakaoLoginButton";
import { UserMenu } from "./UserMenu";

interface AuthMenuProps {
  isLoggedIn: boolean;
  user?: IAuthUser;
  onLogout: () => void;
}

// 헤더 오른쪽의 로그인 영역: 로그인 전에는 카카오 로그인 버튼, 후에는 닉네임과 로그아웃
export const AuthMenu = ({ isLoggedIn, user, onLogout }: AuthMenuProps) =>
  isLoggedIn ? (
    <UserMenu nickname={user?.nickname} onLogout={onLogout} />
  ) : (
    <KakaoLoginButton />
  );
