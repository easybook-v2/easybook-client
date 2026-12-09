import { Spinner } from "../Spinner";

export const LoadingContent = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100dvh-var(--header-height))] bg-gray-50 text-center">
      <Spinner className="mb-4 text-teal-500" />
      <p className="text-base font-medium text-gray-700 mb-2">
        책 목록을 불러오는 중입니다
      </p>
      <p className="text-sm text-gray-500">잠시만 기다려주세요...</p>
    </div>
  );
};
