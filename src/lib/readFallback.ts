// API가 요청한 난이도 대신 원문(5단계)을 내려준 이유.
// 정상적으로 변환본을 받았다면 서버는 이 값을 비워서(null) 보낸다.
export type ContentFallbackReason =
  "DAILY_LIMIT" | "RATE_LIMITED" | "AI_UNAVAILABLE" | "LOGIN_REQUIRED";

// 짧게: 무슨 일이 생겼는지 + 지금 원문을 보여 준다는 것만 알린다
export const FALLBACK_MESSAGES: Record<ContentFallbackReason, string> = {
  DAILY_LIMIT: "오늘 AI 변환 한도를 다 썼어요. 원문으로 보여드려요.",
  RATE_LIMITED: "AI 요청이 몰려 있어요. 원문으로 보여드려요.",
  AI_UNAVAILABLE: "지금은 AI 변환을 쓸 수 없어요. 원문으로 보여드려요.",
  LOGIN_REQUIRED: "로그인하면 쉬운 글로 바꿔 드려요. 원문으로 보여드려요.",
};

// 서버가 새 이유를 추가해도 사용자가 이유 없이 단계만 바뀐 것을 보지 않게 한다
export const getFallbackMessage = (reason: ContentFallbackReason): string =>
  FALLBACK_MESSAGES[reason] ??
  "지금은 쉬운 글로 바꿀 수 없어요. 원문으로 보여드려요.";
