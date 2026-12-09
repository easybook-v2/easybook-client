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

## 브랜치 정리 (필수)

**작업이 끝나면 쓰지 않는 브랜치는 바로 삭제한다.** 쌓아 두지 않는다.

- PR 이 머지되면 그 브랜치는 원격과 로컬 모두 곧바로 지운다
  - 원격: PR 머지 시 `--delete-branch` (또는 GitHub 의 "Delete branch")
  - 로컬: `git branch -d <브랜치>` 후 `git fetch --prune`
- `main`, `develop` 은 지우지 않는다
- 머지되지 않은 브랜치는 버려도 되는지 확인한 뒤에만 지운다
