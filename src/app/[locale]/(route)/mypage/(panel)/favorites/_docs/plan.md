# favorites 작업 계획

## 즐겨찾기 목록 화면 퍼블리싱 (PC)

Figma `FNC-050_마이페이지_내활동_즐겨찾기 목록`(목록 22689:184921과 22689:185345, 빈 화면 22689:185796)을 기준으로 한다. 목록과 필터는 내가 쓴 게시글 화면과 함께 쓰는 `MyPagePostList`로 그린다.

- [x] `src/mock/data/mypageActivity.data.ts`: 즐겨찾기한 게시글 mock 데이터
- [x] `mypage/_components/MyPageSearch`: 제목과 내용 검색창. 댓글과 활동 내역 화면도 함께 쓴다
- [x] `page.tsx`: 제목, 메타데이터, 빈 화면
- [x] 네임스페이스 정하기: `MyPageFavoritesPage`, `MyPageSearch`
- [x] 하드코딩 대신 `useTranslations`, `getTranslations`로 구현
- [x] `src/messages/ko.json`, `en.json`에 키를 동시에 추가
- [x] `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인
- [x] Figma 시안과 빌드 결과의 위치, 크기, 색 비교

## 시안과 다르게 둔 것

- 빈 화면 시안에는 댓글 빈 화면의 아이콘과 문구가 그대로 들어 있어, FI-FE 즐겨찾기 화면의 문구와 `EmptyFavorite` 아이콘을 쓴다.

## API를 연결할 때 할 일

- [ ] 즐겨찾기 목록 API와 무한 스크롤로 바꾸고, 검색어·기간·필터를 요청 값으로 보낸다.
