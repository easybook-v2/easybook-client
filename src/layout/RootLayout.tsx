import { Outlet, ScrollRestoration } from "react-router";

// 모든 페이지의 바깥 틀. 새 화면으로 이동하면 맨 위에서 시작하고,
// 뒤로 가기로 돌아오면 이전 스크롤 위치를 되살린다.
export const RootLayout = () => (
  <>
    <Outlet />
    <ScrollRestoration />
  </>
);
