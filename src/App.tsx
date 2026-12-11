import { useState, useEffect } from "react";
import { RouterProvider } from "react-router";
import { Router } from "./Router";
import { MOBILE_MAX_WIDTH } from "./constants";
import { useMediaQuery } from "./hooks";
import { QueryProvider } from "./lib";
import { MobileOnly, Onboarding } from "./pages";

function App() {
  const [showOnboarding, setShowOnboarding] = useState(true);
  const isMobile = useMediaQuery(`(max-width: ${MOBILE_MAX_WIDTH}px)`);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowOnboarding(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  // 넓은 화면(PC, 태블릿 세로)에서는 앱 대신 모바일 전용 안내만 보여 준다
  if (!isMobile) {
    return <MobileOnly />;
  }

  if (showOnboarding) {
    return <Onboarding />;
  }

  return (
    <>
      <QueryProvider>
        <RouterProvider router={Router} />
      </QueryProvider>
    </>
  );
}

export default App;
