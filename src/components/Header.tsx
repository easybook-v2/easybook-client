import { useLocation, useMatch, useNavigate } from "react-router";
import { ezbookLogo, myIcon } from "../assets";
import { BackButton } from "./BackButton";

export const Header = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const readMatch = useMatch("/read/:id/:page");

  // 메인 화면에서는 뒤로 갈 곳이 없으므로 숨긴다.
  // 읽기 화면은 쪽 이동이 기록에 쌓이므로 책 상세로 바로 돌아가게 한다.
  const showBack = pathname !== "/";
  const backTo = readMatch ? `/detail/${readMatch.params.id}` : undefined;

  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-4">
        {/* 뒤로가기 + 로고 */}
        <div className="flex items-center gap-2">
          {showBack && <BackButton to={backTo} className="-ml-2" />}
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
