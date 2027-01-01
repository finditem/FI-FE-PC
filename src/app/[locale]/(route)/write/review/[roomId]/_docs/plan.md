# write/review/[roomId] 작업 계획

## 후기 작성 화면 퍼블리싱 (PC)

Figma `FNC-040_후기_작성_선택_PC`(21631:188111)와 빈 상태 `FNC-040_후기_작성_PC`(21713:188958)를 기준으로 한다. 주소, 감정·도움 항목 값, 문구는 FI-FE `write/review/[roomId]`를 따른다. 후기 API와 채팅방 API는 아직 옮기지 않아 mock 데이터로 그린다.

- [x] 캐릭터 그림: Figma 원본(감동, 감사, 심쿵) 컬러 PNG를 WebP로 바꿔 `public/review/feeling`에 둔다. 고르지 않은 캐릭터는 Figma처럼 채도를 빼서(`grayscale`) 보여 준다
- [x] `_types`: 감정 값 `ReviewFeelingValue`, 도움 항목 값 `ReviewHelpItemValue`
- [x] `ReviewWriteForm/_internal/ReviewFeelingSelect`: 128px 원 세 개, 고른 캐릭터만 컬러와 초록 배경·테두리
- [x] `ReviewWriteForm/_internal/ReviewHelpChecklist`: 두 칸 체크리스트, 최대 3개까지 고르기
- [x] `ReviewWriteForm`: 제목, 인사 문구, 후기 입력칸(최대 300자), 아래 고정 줄(안내 문구, 취소, 후기 남기기)
- [x] `page.tsx`: 채팅방 번호 확인, mock 채팅방과 내 닉네임으로 인사 문구 채우기
- [x] 네임스페이스 정하기: `ReviewWritePage`
- [x] 하드코딩 대신 `useTranslations`, `getTranslations`로 구현
- [x] `src/messages/ko.json`, `en.json`에 키를 동시에 추가
- [x] `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인
- [x] `npm run test`, `npm run build` 통과
- [x] Figma 시안과 빌드 결과의 위치, 크기, 색 비교 (제목 160, 캐릭터 314, 체크리스트 600, 입력칸 858px로 시안과 같음)

## 다음 작업

- [x] 후기 남기기 완료 팝업(21713:189151): `ReviewWriteForm/_internal/ReviewCompleteModal`, 하트 그림은 Figma 그림을 WebP로 바꿔 `public/review/review-thanks.webp`에 둔다
- [x] 완료 팝업의 '확인'은 이전 화면, '보낸 후기 보기'는 `/mypage/reviews?tab=sent`로 이동
- [x] 번역: `ReviewCompleteModal` 네임스페이스를 ko, en 동시 추가
- [ ] 채팅방 메뉴 '후기 남기기'에서 이 화면으로 이동 (`design/chat-report`의 `roomId` prop 위에서 진행)
- [ ] 후기 도착 화면(21713:189556, 21801:72303)과 로딩(21801:183877)
- [ ] 후기 등록 API, 채팅방 API, 내 정보 API 연결
