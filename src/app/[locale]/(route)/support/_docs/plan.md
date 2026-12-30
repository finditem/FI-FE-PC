# support 작업 계획

## 자주 묻는 질문 퍼블리싱 (PC)

Figma `FNC-050_마이페이지_신고/문의_자주 묻는 질문_PC`(22758:237021 목록, 22776:237369 펼침)를 기준으로 한다. 주소, 질문과 답변 문구, 바로가기 주소는 FI-FE `support`를 따른다. 시안에 마이페이지 사이드 패널이 있어 공통 `MyPagePanelLayout`을 쓴다.

- [x] `layout.tsx`: 메타데이터와 마이페이지 두 칸 배치
- [x] `_constants/FAQ_ITEMS`: 질문 29개의 번호, 분류, 바로가기 주소
- [x] `_components/FaqAccordion`: 분류 탭과 펼침 목록
- [ ] 1:1 문의하기 버튼과 문의 작성 모달. 다음 PR(`design/support-inquiry-modal`)에서 만든다
- [x] 네임스페이스 정하기: `SupportLayout`, `SupportFaqAccordion`
- [x] 하드코딩 대신 `useTranslations`, `getTranslations`로 구현
- [x] `src/messages/ko.json`, `en.json`에 키를 동시에 추가
- [x] `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인
- [x] `npm run test`, `npm run build` 통과
- [x] Figma 시안과 빌드 결과의 위치, 크기, 색 비교

## FI-FE와 다르게 정한 것

- FI-FE는 "전체" 탭에 서비스 소개 질문 6개만 보여 준다. 시안의 "전체" 탭에는 계정 분류 질문이 들어 있어 29개를 모두 보여 준다.
- 고른 탭과 펼친 질문을 주소(`?tab=`, `#faq-N`)에 남기지 않는다. 질문 하나를 링크로 공유해야 하면 그때 옮긴다.
