import { KakaoLoginButton } from "./KakaoLoginButton";
import { LockIcon } from "./LockIcon";
import { LOGIN_REQUIRED_MESSAGE } from "./loginRequiredMessage";

// 로그인하지 않고 책 화면 주소로 들어왔을 때 보이는 안내. 로그인하면 이 주소로 돌아온다
export const LoginRequired = () => (
  <div className="mx-auto flex min-h-[60dvh] w-full max-w-sm flex-col items-center justify-center gap-3 px-6 text-center">
    <span className="text-gray-400">
      <LockIcon size={40} />
    </span>
    <h1 className="mb-2 text-lg font-semibold text-gray-800">
      {LOGIN_REQUIRED_MESSAGE}
    </h1>
    <KakaoLoginButton />
  </div>
);
