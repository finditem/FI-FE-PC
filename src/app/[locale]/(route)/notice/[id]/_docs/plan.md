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
- [ ] 댓글 영역: 댓글 PR(#159, #165, #168, #169)이 머지된 뒤 붙인다
- [ ] 공지사항 상세, 추천 API 연결
