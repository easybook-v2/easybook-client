import { useNavigate } from "react-router";
import { ezbookLogo, myIcon } from "../assets";

export const Header = () => {
  const navigate = useNavigate();
  return (
    <header className="sticky top-0 z-30 h-[var(--header-height)] border-b border-gray-200 bg-white">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-4">
        {/* 로고 */}
        <div className="flex items-center">
          <img src={ezbookLogo} onClick={() => navigate("/")} />
        </div>

        {/* 우측 아이콘들 */}
        <div className="flex items-center gap-6">
          <img src={myIcon} onClick={() => navigate("/mybooks")} />
        </div>
      </div>
    </header>
  );
};
