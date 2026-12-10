interface UserMenuProps {
  // 내 정보를 아직 못 가져왔으면 닉네임 없이 로그아웃만 보인다
  nickname?: string;
  onLogout: () => void;
}

export const UserMenu = ({ nickname, onLogout }: UserMenuProps) => (
  <div className="flex items-center gap-2 text-sm text-gray-600">
    {nickname && <span className="max-w-24 truncate">{nickname}</span>}
    <button className="text-gray-400 underline" onClick={onLogout}>
      로그아웃
    </button>
  </div>
);
