/**
 * 읽은 정도(%). 지금 쪽 앞까지를 읽은 것으로 세고,
 * 마지막 쪽 끝까지 읽으면(isFinished) 100% 이다.
 */
export const getReadingPercent = (
  page: number | undefined,
  totalPages: number,
  isFinished: boolean,
) => {
  if (isFinished) return 100;
  if (!page || totalPages <= 0) return 0;
  return Math.min(100, Math.round(((page - 1) / totalPages) * 100));
};
