# mypage/reports 작업 계획

## 내 신고 내역 목록과 상세 퍼블리싱 (PC)

Figma `FNC-050_마이페이지_신고/문의_내 신고 내역_PC`(22703:233692 빈 화면, 22703:234180 목록, 22758:234735 상태 메뉴, 22758:235008 상세)를 기준으로 한다. 상태 값, 검색 대상, 답변이 있을 때만 결과를 보여 주는 규칙은 FI-FE `mypage/reports`를 따른다. 신고 API는 아직 옮기지 않아 mock 데이터로 그린다.

- [x] `empty-report.svg`, `mypage-back.svg`: 빈 화면 아이콘과 뒤로 가기 아이콘. Figma 원본을 등록한다
- [x] `mypage/_components/SupportHistoryList`: 검색, 상태 필터, 목록, 빈 화면. 내 문의 내역과 함께 쓴다
- [x] `mypage/_components/SupportHistoryDetail`: 뒤로 가기 줄, 접수 내용 카드, 관리자 답변 카드. 내 문의 내역과 함께 쓴다
- [x] `src/mock/data/mypageSupport.data.ts`: 신고 목록과 답변
- [x] `page.tsx`, `[id]/page.tsx`: 목록과 상세. 없는 id는 `notFound()`로 처리한다
- [x] 네임스페이스 정하기: `MyPageSupportHistoryList`, `MyPageSupportHistoryDetail`, `MyPageReports`. 신고 사유는 기존 `ReportReasons`를 쓴다
- [x] 하드코딩 대신 `useTranslations`, `getTranslations`로 구현
- [x] `src/messages/ko.json`, `en.json`에 키를 동시에 추가
- [x] `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인
- [x] `npm run test`, `npm run build` 통과
- [x] Figma 시안과 빌드 결과의 위치, 크기, 색 비교

## 시안과 다르게 정한 것

- 빈 화면 시안에는 활동 내역 문구가 들어 있어, FI-FE의 신고 내역 문구를 쓴다.
- 목록 시안은 줄마다 칩이 달라, 게시글 상태와 처리 상태 칩을 모든 줄에 그린다. 상태 필터로 거른 결과를 줄에서 확인할 수 있어야 하기 때문이다.
- 검색이나 필터 결과가 없을 때의 시안이 없어 빈 화면을 그대로 쓴다.
