import { LockIcon } from "./LockIcon";
import { LOGIN_REQUIRED_MESSAGE } from "./loginRequiredMessage";

// 흐린 책 표지 위에서도 읽히도록 흰 글자에 그림자를 깐다. 가까운 그림자로 윤곽을, 넓은 그림자로 배경을 눌러 준다.
const SHADOWED_TEXT =
  "text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.7),0_2px_10px_rgba(0,0,0,0.5)]";

// 자물쇠 아이콘과 "로그인이 필요합니다." 문구. 위치는 쓰는 쪽에서 정한다
export const LockBadge = () => (
  <span className="flex flex-col items-center gap-2 text-center">
    <LockIcon size={56} />
    <span className={`whitespace-nowrap text-base font-bold ${SHADOWED_TEXT}`}>
      {LOGIN_REQUIRED_MESSAGE}
    </span>
  </span>
);
