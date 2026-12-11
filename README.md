<div align="center">

# 📘 이지북 (EasyBook)

**단어 하나가 장벽이 되지 않도록.**  
어려운 원문을 내 읽기 수준에 맞는 문장으로 바꿔 읽는 모바일 전자책 앱

[앱 열기](https://easybook2-eta.vercel.app) · [소개 페이지](https://easybook-landing-two.vercel.app)

<img src="docs/main.png" alt="이지북 메인 화면" width="320" />

</div>

---

## ✨ 주요 기능

| 기능 | 설명 |
| --- | --- |
| 📖 난이도 조절 | 1~4단계와 원문(5단계) 중에서 고르면 그 수준의 문장으로 바뀐다 |
| 🎚️ 슬라이더 | 읽는 화면에서 슬라이더로 바로 난이도를 바꾼다 |
| 🧪 레벨 테스트 | 테스트 결과로 나에게 맞는 시작 난이도를 추천한다 |
| 🔖 이어 읽기 | 책마다 읽던 난이도를 기억하고, 로그인하면 기기를 바꿔도 이어진다 |
| 🔍 탐색 | 저자·제목 검색, 분류 태그, 월간 추천도서 |
| 💬 카카오 로그인 | 내 책과 읽기 화면은 로그인 후 열린다 |

## 🛠 기술 스택

React 19 · TypeScript · Vite · Tailwind CSS v4 · TanStack Query · React Router · PWA

## 🚀 실행

```bash
yarn install
yarn dev       # 개발 서버
yarn build     # tsc -b && vite build
```

환경변수

- `VITE_API_BASE_URL`: API 서버 주소
- `VITE_KAKAO_CLIENT_ID`: 카카오 로그인 키 (없으면 카카오 로그인 버튼이 보이지 않는다)

## 🤝 작업 컨벤션

브랜치/커밋/정리 규칙은 [CONTRIBUTING.md](CONTRIBUTING.md) 를 따른다. (작업이 끝나면 쓰지 않는 브랜치는 바로 삭제)
