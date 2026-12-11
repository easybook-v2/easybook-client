import { useState } from "react";
import { ezbook } from "../assets";
import { copyText } from "../lib";

type CopyStatus = "idle" | "copied" | "failed";

const STATUS_MESSAGE: Record<CopyStatus, string> = {
  idle: "",
  copied: "링크를 복사했어요. 휴대폰으로 보내 열어 보세요.",
  failed: "복사하지 못했어요. 주소창의 링크를 직접 복사해 주세요.",
};

/** 넓은 화면(PC, 태블릿 세로)에서 앱 대신 보여 주는 모바일 전용 안내 */
export const MobileOnly = () => {
  const [status, setStatus] = useState<CopyStatus>("idle");

  const handleCopy = async () => {
    const isCopied = await copyText(window.location.origin);
    setStatus(isCopied ? "copied" : "failed");
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-white px-6 text-center">
      <img src={ezbook} alt="이지북 로고" className="w-40 h-auto" />
      <h1 className="font-hsjandari text-3xl leading-snug">
        easybook은 모바일에서만 지원돼요
      </h1>
      <p className="max-w-sm text-[15px] leading-relaxed text-gray-500">
        휴대폰으로 이 주소를 열면 바로 읽기를 시작할 수 있어요. 링크를 복사해서 휴대폰으로 보내
        보세요.
      </p>
      <button
        type="button"
        onClick={handleCopy}
        className="rounded-xl bg-[#5eb5a8] px-6 py-3 text-white"
      >
        링크 복사
      </button>
      <p role="status" aria-live="polite" className="min-h-5 text-sm text-[#2b9786]">
        {STATUS_MESSAGE[status]}
      </p>
    </main>
  );
};
