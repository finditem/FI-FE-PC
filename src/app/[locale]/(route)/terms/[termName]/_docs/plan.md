# terms/[termName] 작업 계획

## 약관 네 화면 퍼블리싱 (PC)

Figma 개인정보처리방침(23534:185422), 서비스 이용 약관(23534:186035), 마케팅 수신 약관(23534:185822), 콘텐츠 활용 동의서(23534:186229)를 기준으로 한다. 주소와 동작은 FI-FE `terms/[termName]`을 따른다.

- [x] `src/constants/TERM_CONTENTS`: 회원가입에 있던 약관 전문을 옮겨 함께 쓴다
- [x] `_constants/TERM_PAGE_LIST`: 주소, 본문 키, 선택 약관 여부
- [x] `_components/TermConsent`: 마케팅 수신 약관과 콘텐츠 활용 동의서의 동의 체크박스
- [x] `_components/TermContent`, `_utils/parseTermLines`: 본문을 줄로 그리고 서비스 이용 약관의 항목 번호를 매긴다
- [x] `terms/layout.tsx`, `page.tsx`: 사이드 패널 배치, 메타데이터, 제목과 본문
- [x] 네임스페이스 정하기: `TermsPage`
- [x] `src/messages/ko.json`, `en.json`에 키를 동시에 추가
- [x] `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인
- [x] Figma 시안과 빌드 결과의 위치, 크기, 색 비교

## 후속 작업 (별도 PR)

- [ ] 동의 여부를 읽고 저장하는 API 연결
- [ ] 약관 본문의 옛 서비스 이름 `찾아줘`: 시안과 FI-FE에도 그대로라 바꾸지 않았다. 바꿀 문구가 정해지면 `TERM_CONTENTS` 한 곳만 고친다

## 시안과 다르게 둔 점

- 서비스 이용 약관 시안의 본문 첫 줄 `이용약관`은 화면 제목과 겹쳐 넣지 않았다. 나머지 본문은 시안과 글자가 같다.
- 서비스 이용 약관 제13조는 시안에서 `→` 줄 뒤마다 번호가 1로 다시 시작한다. 편집 중 끊긴 번호로 보여 `a.`부터 `d.`, 그다음 `3.`, `4.`로 이어 매겼다. 디자이너 확인이 필요하다.
