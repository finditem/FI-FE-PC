# hello 작업 계획

## 서비스 소개 퍼블리싱 (PC)

Figma 서비스소개(21290:74199)를 기준으로 한다. 주소와 영문 문구는 FI-FE `hello` 라우트를 따르고, 한국어 문구는 시안을 따른다.

- [x] `public/hello`: 캐릭터, 말풍선 두 개, 로고의 Figma 원본 SVG
- [x] `_components/FeatureSection`: 그림, 제목, 설명을 담는 구역
- [x] `_components/ChatIllustration`, `AlertIllustration`: 채팅 말풍선 그림과 알림 카드 그림
- [x] `_components/CtaSection`: 마무리 문구와 홈으로 가는 버튼
- [x] `page.tsx`: 메타데이터와 구역 배치
- [x] 네임스페이스 정하기: `HelloPage`, `HelloFeatureSection`, `HelloAlertIllustration`, `HelloCtaSection`
- [x] `src/messages/ko.json`, `en.json`에 키를 동시에 추가
- [x] `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인
- [x] Figma 시안과 빌드 결과의 위치, 크기, 색 비교
- [x] `public/hello/post-list-phone.webp`: 게시글 목록 휴대폰 화면(21290:75120)을 PNG 2배로 내보내 무손실 WebP로 바꾼다
- [x] `public/hello/chat-phone.webp`: 채팅방 휴대폰 화면(21290:75132)도 같은 방법으로 바꿔 넣는다

## 참고할 점

- 한국어 시안에는 옛 서비스 이름인 찾아줘가 그대로 있지만, FI-FE처럼 현재 이름인 찾길로 바꿔 썼다.
- 시안의 헤더는 로고만 보이지만, 공통 헤더의 홈 상태에서 나머지를 숨긴 것이라 공통 헤더를 그대로 쓴다.
