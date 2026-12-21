# IDOL_CHAT

아이돌(아티스트)이 팬에게 메시지를 보내고, 팬은 구독해서 받아보는 **버블(Bubble) 스타일 채팅 앱**입니다.

## 핵심 아이디어

- 아티스트가 보내는 메시지(말풍선)를 팬이 구독해서 받아봅니다.
- 팬은 아티스트에게 답장을 보낼 수 있습니다. (아티스트에게는 모아서 보임)
- 구독 중인 아티스트마다 채팅방이 하나씩 생깁니다.

## 사용 기술 (1차 계획)

- 앱: Expo (React Native) + TypeScript → 플레이스토어 배포
- 서버·DB·로그인: Supabase
- 관리자 화면(아티스트용): 나중에 웹으로 추가

## 폴더 구조

```
IDOL_CHAT/
├─ README.md            이 파일
├─ docs/
│  ├─ 기획.md           기능 목록, 화면 목록
│  └─ 구조.md           폴더·데이터 설명
├─ mobile/              팬이 쓰는 앱
│  ├─ app/              화면 (파일 이름 = 화면 주소)
│  │  ├─ _layout.tsx
│  │  ├─ login.tsx            로그인
│  │  ├─ (tabs)/
│  │  │  ├─ _layout.tsx       아래 탭 메뉴
│  │  │  ├─ index.tsx         내 채팅방 목록
│  │  │  ├─ discover.tsx      아티스트 찾기
│  │  │  └─ me.tsx            내 정보
│  │  └─ chat/[artistId].tsx  채팅방
│  └─ src/
│     ├─ lib/supabase.ts      서버 연결
│     ├─ types.ts             데이터 모양
│     └─ components/MessageBubble.tsx
├─ admin/               아티스트용 관리 화면 (나중에)
└─ supabase/
   └─ schema.sql        데이터베이스 표 설계
```

## 진행 순서

1. 틀 만들기 ← 지금 여기
2. `mobile` 폴더에 Expo 프로젝트 설치
3. Supabase 프로젝트 만들고 `schema.sql` 실행
4. 로그인 → 채팅방 목록 → 채팅 화면 순서로 완성
5. 구독(결제), 알림(푸시) 추가
