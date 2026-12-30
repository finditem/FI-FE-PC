# mypage/reviews 작업 계획

## 찾길 후기 화면 퍼블리싱 (PC)

Figma `FNC-041_후기`(22564:195950, 22564:196435, 22595:182177, 22595:182801, 22595:182376)를 기준으로 한다. 주소, 탭 쿼리, 문구는 FI-FE `mypage/reviews`를 따른다. 후기 API는 아직 옮기지 않아 mock 데이터로 그린다.

- [x] 아이콘: 가로 점 `DotHorizontal`, 빈 화면 그림 `EmptyReceivedReview`, `EmptySentReview`, `EmptyHiddenReview`를 Figma 원본으로 등록한다
- [x] `KebabMenuPopover`, `useTabQuery`: 후기와 사용자 프로필이 함께 쓰는 더보기 메뉴와 탭 쿼리
- [x] `src/components/domain/ReviewCard`: 후기 카드. 사용자 프로필의 받은 후기 탭과 함께 쓴다
- [x] `_components/ReviewsView`: 탭 세 개, 후기 개수와 목록, 빈 화면, 로딩 스켈레톤, 후기 숨기기와 토스트
- [x] `src/mock/data/mypageReviews.data.ts`: 받은 후기 mock 데이터
- [x] 네임스페이스 정하기: `MyPageReviewsPage`, `ReviewCard`
- [x] 하드코딩 대신 `useTranslations`, `getTranslations`로 구현
- [x] `src/messages/ko.json`, `en.json`에 키를 동시에 추가
- [x] `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인
- [x] `npm run test`, 빌드 통과
- [x] Figma 시안과 빌드 결과의 위치, 크기, 색 비교

## 시안이나 API가 나오면 할 일

- [ ] 보낸 후기 목록: 시안에 화면이 없다. 빈 화면 문구는 FI-FE를 따랐다
- [ ] 숨긴 후기 목록과 숨김 해제: 시안에 빈 화면만 있고, FI-FE API에도 숨긴 후기를 받거나 해제하는 요청이 없다
- [ ] 후기 목록 API와 후기 숨기기 API 연동 후 `mock` 쿼리(`loading`, `empty`) 제거
