# mypage/inquiries 작업 계획

## 내 문의 내역 목록과 상세 퍼블리싱 (PC)

Figma `FNC-050_마이페이지_신고/문의_내 문의 내역_PC`(22758:235461 빈 화면, 22758:235694 목록, 22758:235960 상태 메뉴, 22758:236502 상세)를 기준으로 한다. 상태 값과 추가 메시지 전송은 FI-FE `mypage/inquiries`를 따른다. 문의 API는 아직 옮기지 않아 mock 데이터로 그린다.

- [x] `empty-inquiry.svg`: 빈 화면 아이콘. Figma 원본을 등록한다
- [x] `src/mock/data/mypageSupport.data.ts`: 문의 목록과 답변
- [x] `page.tsx`: 목록. 신고 내역과 같은 `SupportHistoryList`를 쓴다
- [x] `[id]/page.tsx`: 상세. 신고 내역과 같은 `SupportHistoryDetail`을 쓰고, 없는 id는 `notFound()`로 처리한다
- [x] `[id]/_components/InquiryMessageForm`: 화면 아래에 고정된 추가 메시지 입력 줄
- [x] 네임스페이스 정하기: `MyPageInquiries`
- [x] 하드코딩 대신 `useTranslations`, `getTranslations`로 구현
- [x] `src/messages/ko.json`, `en.json`에 키를 동시에 추가
- [x] `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인
- [x] `npm run test`, `npm run build` 통과
- [x] Figma 시안과 빌드 결과의 위치, 크기, 색 비교

## 시안과 다르게 정한 것

- 상태 메뉴 시안에는 "전체"가 없고 두 번째 항목이 "접수중"이다. 필터를 풀 방법이 없고 "접수"와 구분되지 않아, 신고 내역 시안처럼 맨 위에 "전체"를 두고 "검토중"으로 쓴다.
- 보낸 메시지가 쌓이는 모양이 시안에 없어, 보내면 입력칸을 비우고 토스트만 띄운다.
