import { createBrowserRouter } from "react-router";
import { KakaoCallback, Main, MyBooks, Onboarding, Test1 } from "./pages";
import { KAKAO_CALLBACK_PATH } from "./lib/kakaoLogin";
import { RequireLogin } from "./components/auth/RequireLogin";
import { AppLayout, RootLayout } from "./layout";
import Detail from "./pages/Detail";
import Read from "./pages/Read";
import { Test2 } from "./pages/test/Test2";

export const Router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        path: "/onboarding",
        element: <Onboarding />,
      },
      {
        path: KAKAO_CALLBACK_PATH,
        element: <KakaoCallback />,
      },
      // 헤더를 따로 그리는 책 화면들. 로그인하지 않으면 주소로 들어와도 열리지 않는다
      {
        element: <RequireLogin withHeader />,
        children: [
          {
            path: "/detail/:id",
            element: <Detail />,
          },
          {
            path: "/test1/:id",
            element: <Test1 />,
          },
          {
            path: "/test2/:id",
            element: <Test2 />,
          },
        ],
      },

      {
        path: "/",
        element: <AppLayout />,
        children: [
          {
            path: "/",
            element: <Main />,
          },
          // 내 책과 읽기는 로그인해야 열린다
          {
            element: <RequireLogin />,
            children: [
              {
                path: "/mybooks",
                element: <MyBooks />,
              },
              {
                path: "/read/:id/:page",
                element: <Read />,
              },
            ],
          },
        ],
      },
    ],
  },
]);
