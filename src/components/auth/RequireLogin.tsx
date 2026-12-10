import { Outlet } from "react-router";
import { useAuth } from "../../hooks/useAuth";
import { Header } from "../Header";
import { LoginRequired } from "./LoginRequired";

interface RequireLoginProps {
  // 헤더가 없는 화면 묶음(책 상세 등)에서는 안내 위에 헤더를 같이 보여준다
  withHeader?: boolean;
}

// 라우트 묶음을 감싸서, 로그인하지 않았으면 안으로 들어가지 못하고 안내를 보여준다
export const RequireLogin = ({ withHeader = false }: RequireLoginProps) => {
  const { isLoginRequired } = useAuth();

  if (!isLoginRequired) return <Outlet />;

  return (
    <>
      {withHeader && <Header />}
      <LoginRequired />
    </>
  );
};
