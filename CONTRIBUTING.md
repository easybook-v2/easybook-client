# 작업 컨벤션

## 브랜치

- `main`: 운영 (Vercel 이 이 브랜치를 배포한다)
- `develop`: 통합 브랜치 (기본 브랜치)
- 작업 브랜치: `feat/…`, `fix/…`, `chore/…` 로 `develop` 에서 따서 만든다

## 흐름

1. 작업 브랜치를 `develop` 으로 PR → 머지
2. `develop` → `main` PR → 머지 (운영 배포)

## 커밋 메시지

`<type>: <설명>` 형식. type 은 `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf`, `ci`.

## import 규칙 (배럴 파일)

**다른 폴더의 코드는 개별 파일이 아니라 그 폴더의 배럴(`index.ts`)로 가져온다.**

```ts
// 좋음
import { useAuth, useGetAllBooks } from "../hooks";
import { getReadingPercent } from "../lib";
import { Button } from "../components";

// 나쁨: 개별 파일 경로
import { useAuth } from "../hooks/useAuth";
import Button from "../components/Button";
```

- 배럴이 있는 폴더: `apis`, `lib`, `model`, `hooks`, `components`(하위 `auth`, `main`, `read`, `feedback`, `mybooks` 포함), `pages`, `layout`, `assets`, `constants`
- **같은 폴더 안에서는 `./파일` 로 가져온다.** 배럴을 거치면 서로를 물고 도는 순환 참조가 생기기 쉽다
- 새 훅/유틸/API/컴포넌트 파일을 만들면 그 폴더의 `index.ts` 에도 `export * from "./파일";` 을 추가한다
- 기본 내보내기(`export default`)는 배럴에서 이름을 붙여 내보낸다. 예: `export { default as Button } from "./Button";`
- 순환 참조가 생기면 배럴에 넣는 위치를 바꾼다. 예: `RequireLogin` 은 `Header` 와 `auth` 배럴이 서로를 물게 되어, `auth` 가 아니라 `components/index.ts` 에서 내보낸다
- 확인: `npx madge --circular --extensions ts,tsx src` 가 0건이어야 한다 (`tsc -b`, `eslint src` 와 함께)

## 브랜치 정리 (필수)

**작업이 끝나면 쓰지 않는 브랜치는 바로 삭제한다.** 쌓아 두지 않는다.

- PR 이 머지되면 그 브랜치는 원격과 로컬 모두 곧바로 지운다
  - 원격: PR 머지 시 `--delete-branch` (또는 GitHub 의 "Delete branch")
  - 로컬: `git branch -d <브랜치>` 후 `git fetch --prune`
- `main`, `develop` 은 지우지 않는다
- 머지되지 않은 브랜치는 버려도 되는지 확인한 뒤에만 지운다
