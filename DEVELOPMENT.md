# 개발 안내

## 기술 스택

React 19, TypeScript, Vite, Tailwind CSS v4, TanStack Query, React Router, PWA(vite-plugin-pwa)

## 실행

```bash
yarn install
yarn dev       # 개발 서버
yarn build     # tsc -b && vite build
yarn preview   # 빌드 결과 확인
```

## 환경변수

- `VITE_API_BASE_URL`: API 서버 주소
- `VITE_KAKAO_CLIENT_ID`: 카카오 로그인 키 (없으면 카카오 로그인 버튼이 보이지 않는다)

## 배포

Vercel 이 `main` 브랜치를 운영으로 배포한다. 브랜치 흐름과 커밋, import 규칙은 [CONTRIBUTING.md](CONTRIBUTING.md) 를 따른다.
