import { MyMenu } from "./MyMenu";
import { UserName } from "./UserName";

interface UserMenuProps {
  // 내 정보를 아직 못 가져왔으면 이름 없이 MY 아이콘만 보인다
  nickname?: string;
  onLogout: () => void;
}

// 로그인한 사용자의 헤더 영역: "이름님"과 MY 메뉴. 로그아웃은 MY 메뉴 안에 있다
export const UserMenu = ({ nickname, onLogout }: UserMenuProps) => (
  <div className="flex items-center gap-3">
    {nickname && (
      <UserName nickname={nickname} className="text-sm text-gray-700" />
    )}
    <MyMenu nickname={nickname} onLogout={onLogout} />
  </div>
);
