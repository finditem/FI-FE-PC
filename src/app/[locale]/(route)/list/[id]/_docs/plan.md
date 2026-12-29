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

## 즐겨찾기 흐름 (mock)

Figma `FNC-063_공통_로그인안내_즐겨찾기_PC`, `FNC-030_게시글_즐겨찾기_성공·실패·해제_PC`를 기준으로 한다. 로그인 상태와 즐겨찾기 API가 아직 없어 `MOCK_LIST_DETAIL_VIEWER`로 흉내 낸다.

- [x] 로그인 안내 모달을 `LoginRequiredModal`로 분리해 채팅하러 가기와 즐겨찾기에서 함께 사용
- [x] `useToggleFavorite` 훅: 비로그인이면 모달, 로그인이면 mock 요청 후 성공·해제·실패 토스트
- [x] 요청 중 즐겨찾기 버튼 비활성화
- [x] 토스트 문구 ko/en 추가 (시안의 "해체"는 "해제"로 고침)
- [x] 라우트 전용 `LoginRequiredModal`을 지우고 공통 `GuestLoginModal`(`src/components/domain`)로 교체

## 공유하기

Figma `FNC-029_게시글_상세조회_공유·공유 성공·공유 실패_PC`를 기준으로 한다. 공유 모달은 공통 `ContentShareModal`(design/content-share-modal 브랜치)을 쓴다.

- [x] 공유 버튼을 누르면 지금 주소로 `ContentShareModal` 열기
- [x] 카카오톡 공유 카드에 제목, 본문, 대표 사진, 주소, 즐겨찾기·댓글·조회 수 넣기 (`commentCount` mock 추가)
- [x] 링크 복사 성공 토스트 확인

## 타인 게시글 더보기 메뉴

Figma `FNC-029_게시글_상세조회_타인 더보기_PC`를 기준으로 한다.

- [x] 더보기 버튼 아래 공통 `KebabMenu`(Small)로 작성자 신고하기·차단하기 메뉴
- [x] 다시 누르기, 바깥 클릭, Esc로 닫기
- [x] 비로그인이면 메뉴를 고른 뒤 로그인 안내 모달(`FNC-063_공통_로그인안내_신고_PC`)
- [x] 신고 모달(`FNC-046_신고차단_신고`·`신고 사유`·`신고 접수`) 연결 (공통 `ReportModal`, design/report-modal 브랜치)
- [x] 차단 확인 모달(`FNC-047_신고차단_차단`·`차단성공`·`차단실패`) 연결 (`BlockAuthorModal`, mock 요청)
- [ ] 내 게시글 더보기 메뉴(수정·삭제·찾음 상태 변경)

### 후속 작업

- [ ] 댓글 목록, 답글, 댓글 더 보기, 댓글 입력
- [ ] 비슷한 분실물 목록
- [ ] 게시글 상세 API 연동, 더보기 메뉴 동작
- [ ] 즐겨찾기 API와 로그인 상태 연동(`useToggleFavorite`의 mock 요청 교체)
- [ ] 로그인 상태를 옮긴 뒤 로그인한 사용자는 모달 없이 채팅방으로 이동
- [ ] 등록 시각을 "6일 전" 같은 경과 시간 표기로 변경
