// 배열을 size 개씩 끊어서 나눈다. 마지막 묶음은 더 적을 수 있다
export const chunk = <T>(items: readonly T[], size: number): T[][] =>
  Array.from({ length: Math.ceil(items.length / size) }, (_, index) =>
    items.slice(index * size, (index + 1) * size),
  );
