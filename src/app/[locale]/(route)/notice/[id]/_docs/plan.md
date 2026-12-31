# notice/[id] 작업 계획

## 공지사항 상세 퍼블리싱 (PC)

Figma 공지사항 상세(22006:72122), 실패(22191:80078), 로딩(22191:81225)을 기준으로 한다. 동작과 문구는 FI-FE `notice/[id]` 라우트를 따른다. 시안에 왼쪽 패널이 없어 `(panel)` 밖에 둔다.

- [x] `_components/NoticeDetailHeader`: 이전으로, 화면 이름, 공유 버튼과 공유 모달
- [x] `_components/NoticeDetailContent`: 뱃지, 제목, 등록일과 작성자, 내용, 추천·조회 수
- [x] `_components/NoticeDetailSkeleton`, `loading.tsx`, `error.tsx`: 로딩 스켈레톤과 실패 토스트
- [x] `page.tsx`: 메타데이터, 없는 공지사항이면 `notFound()`
- [x] 네임스페이스 정하기: `NoticeDetailHeader`, `NoticeDetailContent`, `NoticeDetailError`
- [x] `src/messages/ko.json`, `en.json`에 키를 동시에 추가
- [x] `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인
- [x] Figma 시안과 빌드 결과의 위치, 크기, 색 비교
- [ ] 공지사항 상세, 추천 API 연결

## 댓글 영역 퍼블리싱 (PC)

Figma 공지사항 상세의 `List`(22006:72298)와 `Comment Composer`(22006:71021), 로딩(22191:81225)을 기준으로 한다. 공통 `CommentList`는 다른 PR(#159, #162, #165, #168, #169)이 함께 고치고 있어 건드리지 않고 그대로 쓴다.

- [x] `_components/NoticeComments`: 댓글 목록, 답글 펼침과 답글 작성, 등록한 댓글과 답글 붙이기
- [x] `NoticeComments/_internal/NoticeCommentInput`: 댓글 입력 칸
- [x] `_hooks/useNoticeComments`, `useNoticeReplies`, `useSubmitNoticeComment`: mock 댓글 불러오기와 등록
- [x] `src/mock/data/notice.data.ts`: 댓글, 답글, 쓰는 사람
- [x] `_components/NoticeDetailSkeleton`: 댓글 자리 스켈레톤
- [x] 네임스페이스 정하기: `NoticeCommentInput`. ko, en에 함께 추가
- [x] `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인
- [x] Figma 시안과 빌드 결과의 위치, 크기, 색 비교

## 후속 작업 (별도 PR)

- [ ] 댓글 PR(#159, #162, #165, #168, #169)이 머지되면 좋아요, 신고·차단·삭제 메뉴, 이미지 첨부와 미리 보기 연결
- [ ] 답글에 다는 답글(시안의 답글 2번): 공통 `CommentList`에 아직 없다
- [ ] 댓글 목록, 등록, 답글 API 연결
