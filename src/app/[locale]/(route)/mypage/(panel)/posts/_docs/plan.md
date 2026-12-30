# posts 작업 계획

## 내가 쓴 게시글 화면 퍼블리싱 (PC)

Figma `FNC-050_마이페이지_내활동`(목록 22595:189712, 빈 화면 22595:215334, 기간 22689:181767, 필터 22689:182136)을 기준으로 한다. 문구와 필터 동작은 FI-FE `mypage/posts`를 따르고, 목록 API는 아직 옮기지 않아 mock 데이터를 화면에서 거른다.

- [x] `src/mock/data/mypageActivity.data.ts`: 시안 예시 게시글과 필터 확인용 게시글
- [x] `PostListCard`에 떨어진 카드 모양(`variant="raised"`) 추가
- [x] `mypage/_components/MyPagePeriodFilter`: 기간 칩과 기간 설정 모달. 다른 내 활동 화면도 함께 쓴다
- [x] `mypage/_components/MyPagePostFilter`: 분류, 카테고리, 정렬, 찾음 여부 칩과 필터 모달
- [x] `mypage/_components/MyPagePostList`: 필터 줄과 목록
- [x] `page.tsx`: 제목, 메타데이터, 빈 화면
- [x] 네임스페이스 정하기: `MyPagePostsPage`, `MyPagePeriodFilter`, `MyPagePostFilter`
- [x] 하드코딩 대신 `useTranslations`, `getTranslations`로 구현
- [x] `src/messages/ko.json`, `en.json`에 키를 동시에 추가
- [x] `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인
- [x] Figma 시안과 빌드 결과의 위치, 크기, 색 비교

## API를 연결할 때 할 일

- [ ] 내가 쓴 게시글 목록 API와 무한 스크롤로 바꾸고, 기간과 필터를 요청 값으로 보낸다. 이때 `filterMyPagePosts`를 지운다.
- [ ] 다른 화면에 다녀와도 조건이 남아야 하면 필터 값을 주소 쿼리로 옮긴다.
