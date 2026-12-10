import instance from "../lib/axios";
import { chunk } from "../lib/chunk";
import type { ILegacyReadingRecord } from "../lib/legacyReadingHistory";

// 서버가 한 번에 받는 최대 개수
export const MAX_IMPORT_RECORDS = 200;

// 이 브라우저에 남은 예전 읽은 기록을 서버 기록에 합친다. 많으면 나눠서 보내고, 하나라도 실패하면 던진다
export const postReadingHistoryImport = async (
  records: ILegacyReadingRecord[],
): Promise<void> => {
  for (const batch of chunk(records, MAX_IMPORT_RECORDS)) {
    await instance.post("/books/reading-history/import", { records: batch });
  }
};
