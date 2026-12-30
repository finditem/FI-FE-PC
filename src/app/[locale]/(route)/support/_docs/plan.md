# support 작업 계획

## 자주 묻는 질문 퍼블리싱 (PC)

Figma `FNC-050_마이페이지_신고/문의_자주 묻는 질문_PC`(22758:237021 목록, 22776:237369 펼침)를 기준으로 한다. 주소, 질문과 답변 문구, 바로가기 주소는 FI-FE `support`를 따른다. 시안에 마이페이지 사이드 패널이 있어 공통 `MyPagePanelLayout`을 쓴다.

- [x] `layout.tsx`: 메타데이터와 마이페이지 두 칸 배치
- [x] `_constants/FAQ_ITEMS`: 질문 29개의 번호, 분류, 바로가기 주소
- [x] `_components/FaqAccordion`: 분류 탭과 펼침 목록
- [x] 네임스페이스 정하기: `SupportLayout`, `SupportFaqAccordion`
- [x] 하드코딩 대신 `useTranslations`, `getTranslations`로 구현
- [x] `src/messages/ko.json`, `en.json`에 키를 동시에 추가
- [x] `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인
- [x] `npm run test`, `npm run build` 통과
- [x] Figma 시안과 빌드 결과의 위치, 크기, 색 비교

## 1:1 문의 작성 모달 퍼블리싱 (PC)

Figma `FNC-050_마이페이지_신고/문의_자주 묻는 질문_드롭다운_PC`(22776:237612 처음, 22796:239427 카테고리, 22796:240049 입력 완료, 22796:239814 등록 후)를 기준으로 한다.

- [x] `_components/InquiryButton`: 목록 아래 1:1문의하기 버튼
- [x] `_components/InquiryModal`: 제목, 이메일과 추천 이메일, 카테고리, 내용 입력과 검증, 등록 토스트
- [x] `InquiryImageField`: 사진 첨부 칸. 파일 형식, 크기, 장수 검사와 대표 표시, 삭제
- [ ] 문의 등록 API 연동. 등록에 성공하면 FI-FE처럼 등록한 문의 상세로 옮긴다
- [x] 네임스페이스 정하기: `InquiryModal`
- [x] 하드코딩 대신 `useTranslations`로 구현하고 ko, en 키를 동시에 추가
- [x] Figma 시안과 빌드 결과의 위치, 크기, 색 비교

## FI-FE와 다르게 정한 것

- FI-FE는 "전체" 탭에 서비스 소개 질문 6개만 보여 준다. 시안의 "전체" 탭에는 계정 분류 질문이 들어 있어 29개를 모두 보여 준다.
- 고른 탭과 펼친 질문을 주소(`?tab=`, `#faq-N`)에 남기지 않는다. 질문 하나를 링크로 공유해야 하면 그때 옮긴다.

## 시안과 다르게 정한 것

- 문의 내용은 FI-FE와 같이 필수이고 500자까지 쓴다. 시안은 선택이고 300자까지다.
- 시안의 "신고 내용 (선택)" 라벨은 "문의 내용"으로, "문의 내력"은 "문의 내역"으로 바로잡았다.
