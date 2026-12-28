# list/[id] 작업 계획

## 게시글 상세 상단 섹션 퍼블리싱 (PC)

Figma `FNC-029_게시글_상세조회_PC`(21005:51547)의 `Post Detail Section`을 기준으로 한다. 댓글과 비슷한 분실물은 PR 크기를 지키기 위해 뒤이은 작업으로 나눈다.

- [x] 라우트 레이아웃(메타데이터)과 `page.tsx`
- [x] 게시글 상세 타입과 mock 데이터(`src/mock/data/listDetail.data.ts`)
- [x] 사진 캐러셀: 525x541 사진, 이전·다음 버튼, 현재 위치 점
- [x] 게시글 정보: 분실/발견·카테고리 칩, 즐겨찾기·공유·더보기 버튼, 제목
- [x] 작성자 프로필(사진, 닉네임, 작성글·현재 채팅 수), 본문, 등록 시각·조회·즐겨찾기 수
- [x] 위치 미리보기 칸과 분실장소·분실일 행, 스크롤 영역 아래 흐림
- [x] 채팅하러 가기 버튼
- [x] 채팅하러 가기를 누르면 로그인 안내 모달(`FNC-063_공통_로그인안내`, `ConfirmModal`) 열기
- [x] 네임스페이스 이름 정하기: `ListDetailLayout`, `PostImageCarousel`, `PostInformation`
- [x] 하드코딩 대신 `t()`/`useTranslations`, `getTranslations`로 구현
- [x] `src/messages/ko.json`, `en.json`에 키를 동시에 추가
- [x] `npm run lint:i18n-literal`, `npm run check:i18n-keys` 로컬 실행해 통과 확인
- [x] Figma 시안과 나란히 캡처해 비교

### 후속 작업

- [ ] 댓글 목록, 답글, 댓글 더 보기, 댓글 입력
- [ ] 비슷한 분실물 목록
- [ ] 게시글 상세 API 연동, 즐겨찾기·공유·더보기 메뉴 동작
- [ ] 로그인 상태를 옮긴 뒤 로그인한 사용자는 모달 없이 채팅방으로 이동
- [ ] 등록 시각을 "6일 전" 같은 경과 시간 표기로 변경
