# IDOL_CHAT

아이돌(아티스트)이 팬에게 메시지를 보내고, 팬은 구독해서 받아보는 **버블(Bubble) 스타일 채팅 앱**입니다.

## V4 화면 체험

[IDOL_CHAT-v4.html](docs/demo/IDOL_CHAT-v4.html)을 열고 **Download raw file** 버튼으로 내려받은 뒤 Chrome에서 실행하세요. 별도 설치 없이 가상 아티스트와 샘플 메시지로 체험할 수 있습니다.

| 아티스트 프로필 | 보관함 |
| --- | --- |
| <img src="docs/demo/sheet4.png" width="300" alt="화면 아래에서 열린 프로필"> | <img src="docs/demo/archive4.png" width="300" alt="저장한 메시지를 펼친 보관함"> |

아티스트를 누르면 프로필이 화면 아래에 열립니다. 채팅에서 하트를 누른 뒤 보관함의 **저장한 메시지**를 펼쳐 보세요. 사진 확대, 음성·영상 재생, 닉네임 변경과 다크 모드도 체험할 수 있습니다.

새로고침하면 데이터가 초기화됩니다. 로그인과 구독은 체험용이며 실제 계정 정보는 입력하지 마세요. [모바일 앱 실행 방법](mobile/README.md)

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

## 개발 현황

Expo 앱과 화면 데모를 구현했습니다. 실제 인증, 실시간 메시지, 결제, 푸시 알림은 아직 연결하지 않았습니다. Supabase 스키마는 초안이며 실제 사용 전에 팬 답장 공개 범위, 발신자 역할과 프로필 수정 권한을 검토해야 합니다.
