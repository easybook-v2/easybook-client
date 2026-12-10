import { useEffect } from "react";
import {
  getSavedReadingLevel,
  isValidReadingLevel,
  saveReadingLevel,
} from "../lib/readingLevel";
import { useAuth } from "./useAuth";
import { useSaveReadingLevel } from "./useSaveReadingLevel";

/**
 * 로그인했을 때 이 브라우저의 레벨 테스트 결과와 서버에 저장된 내 난이도를 맞춘다.
 * - 서버에 있으면 서버 값을 따른다 (다른 기기에서 정한 값을 이어받는다)
 * - 서버에 없고 이 브라우저에만 있으면 서버로 올린다 (로그인하기 전에 본 테스트 결과를 잃지 않는다)
 * 올리지 못하면 이 브라우저 값을 그대로 두고, 내 정보를 다시 받을 때 다시 시도한다.
 */
export const useSyncReadingLevelOnLogin = () => {
  const { user } = useAuth();
  const saveLevel = useSaveReadingLevel();
  const isUserReady = Boolean(user);
  const serverLevel = isValidReadingLevel(user?.readingLevel)
    ? user.readingLevel
    : null;

  useEffect(() => {
    if (!isUserReady) return;
    const localLevel = getSavedReadingLevel();

    if (serverLevel !== null) {
      if (localLevel !== serverLevel) saveReadingLevel(serverLevel);
      return;
    }
    if (localLevel !== null) saveLevel(localLevel);
  }, [isUserReady, serverLevel, saveLevel]);
};
