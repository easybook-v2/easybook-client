import { Outlet, ScrollRestoration } from "react-router";
import { useMigrateLocalReadingHistory } from "../hooks/useMigrateLocalReadingHistory";
import { useSyncReadingLevelOnLogin } from "../hooks/useSyncReadingLevelOnLogin";

// 모든 페이지의 바깥 틀. 새 화면으로 이동하면 맨 위에서 시작하고,
// 뒤로 가기로 돌아오면 이전 스크롤 위치를 되살린다.
export const RootLayout = () => {
  // 어느 화면으로 로그인해 들어와도 이 브라우저의 예전 읽은 기록을 서버로 옮긴다
  useMigrateLocalReadingHistory();
  // 로그인하면 레벨 테스트 결과도 서버와 맞춘다 (기기를 바꿔도 내 난이도가 이어지게)
  useSyncReadingLevelOnLogin();

  return (
    <>
      <Outlet />
      <ScrollRestoration />
    </>
  );
};
