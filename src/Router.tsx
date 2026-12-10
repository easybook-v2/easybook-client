import { createBrowserRouter } from "react-router";
import { KakaoCallback, Main, MyBooks, Onboarding, Test1 } from "./pages";
import { KAKAO_CALLBACK_PATH } from "./lib/kakaoLogin";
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

      {
        path: "/",
        element: <AppLayout />,
        children: [
          {
            path: "/",
            element: <Main />,
          },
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
]);
