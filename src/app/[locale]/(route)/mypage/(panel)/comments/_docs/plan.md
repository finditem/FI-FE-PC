# comments 작업 계획

## 내가 쓴 댓글 화면 퍼블리싱 (PC)

Figma `FNC-050_마이페이지_내활동`(목록 22689:183990, 정렬 메뉴 22595:216302, 빈 화면 22689:184579)을 기준으로 한다. 문구와 필터 동작은 FI-FE `mypage/comments`를 따른다.

- [x] `src/mock/data/mypageActivity.data.ts`: 일반 댓글, 답글, 사진 댓글과 검색·기간 확인용 댓글
- [x] `_components/MyPageCommentList`: 검색창, 기간 칩, 목록, 빈 화면
- [x] `_components/MyPageCommentList/_internal/CommentSortFilter`: 정렬 칩과 메뉴. Esc 키로 닫고 포커스를 칩으로 돌려준다
- [x] `_components/MyPageCommentList/_internal/CommentCard`: 댓글 한 줄. 누르면 게시글로 이동한다
- [x] `page.tsx`: 제목과 메타데이터
- [x] 네임스페이스 정하기: `MyPageCommentsPage`, `MyPageCommentList`
- [x] 하드코딩 대신 `useTranslations`, `getTranslations`로 구현
- [x] `src/messages/ko.json`, `en.json`에 키를 동시에 추가
- [x] `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인
- [x] Figma 시안과 빌드 결과의 위치, 크기, 색 비교

## API를 연결할 때 할 일

- [ ] 댓글 목록 API와 무한 스크롤로 바꾸고, 검색어·기간·정렬을 요청 값으로 보낸다.
