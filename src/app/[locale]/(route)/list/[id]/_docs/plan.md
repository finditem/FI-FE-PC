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
- [x] 내 게시글 더보기 메뉴(수정·삭제·찾음 상태 변경) - 아래 항목으로 나눔

## 내 게시글 더보기 메뉴 (mock)

Figma `FNC-026_게시글_수정_내페이지 더보기_PC`, `FNC-027_게시글_삭제_더보기·삭제·삭제_완료·삭제_실패_PC`, `FNC-028_게시글_찾음상태변경_더보기·완료_PC`를 기준으로 한다. 수정 화면과 수정 횟수 제한(`FNC-026_게시글_수정 횟수 제한_PC`)은 글쓰기 라우트 작업이라 여기서는 메뉴까지만 둔다. 내 글 여부는 `MOCK_LIST_DETAIL_VIEWER.isMine`으로 나눈다.

- [x] `PostMoreMenu`가 메뉴 항목을 받도록 바꿔 타인·내 게시글 메뉴에서 함께 사용
- [x] 게시글 타입과 mock에 `postStatus`, `isMine`, `shouldDeleteFail`, `shouldStatusChangeFail` 추가
- [x] 내 게시글이면 게시글 수정하기·삭제하기·찾았음(분실·발견) 상태로 변경 메뉴
- [x] 삭제 확인 모달(`DeletePostModal`): 성공하면 목록으로 이동해 완료 토스트, 실패하면 실패 토스트
- [x] 찾음 상태 변경 `useChangePostStatus` 훅: mock 요청 후 성공·실패 토스트, 성공하면 칩을 `되찾음`으로 바꾸고 메뉴 문구 전환
- [x] 네임스페이스는 기존 `PostInformation`에 키 추가
- [x] `src/messages/ko.json`, `en.json`에 키를 동시에 추가
- [x] `npm run lint:i18n-literal`, `npm run check:i18n-keys` 로컬 실행해 통과 확인
- [ ] 게시글 수정하기를 누르면 수정 화면으로 이동 (글쓰기 라우트에 수정 화면이 생긴 뒤)

## 댓글 목록 연결 (mock)

Figma `FNC-029_게시글_상세조회_PC`의 `Comments Section`을 기준으로 한다. 공통 `CommentList`(#136)를 게시글 아래에 붙이고, 댓글 API가 없어 mock 데이터(`src/mock/data/comment.data.ts`)를 잘라 페이지처럼 보여 준다.

- [x] 댓글·답글 mock 데이터 추가
- [x] `usePostComments`: 댓글을 6개씩 보여 주고 더 보기로 이어 붙이기
- [x] `usePostReplies`: 답글 칸을 펼치면 답글을 2개씩 보여 주고 더 보기로 이어 붙이기
- [x] `PostComments`로 `CommentList`를 게시글 정보 아래 64px 간격에 배치
- [x] 댓글 입력 칸(`Comment Composer`): `PostCommentInput`에 공통 `InputField`, 이미지 첨부 버튼, 댓글 등록 버튼 배치
- [x] `useSubmitComment`: 비로그인이면 로그인 안내 모달, 로그인이면 mock 등록 후 목록 맨 앞에 붙이고 실패하면 토스트
- [x] 네임스페이스 `PostCommentInput` 문구 ko/en 추가
- [ ] 댓글 이미지 첨부와 미리 보기(FNC-033 이미지첨부 시안)
- [x] 답글 작성(FNC-033): 공통 `CommentList`의 답글 작성 칸에 `useSubmitComment`를 연결해 mock 답글을 그 댓글의 답글 칸에 붙이기
- [ ] 답글의 답글 작성
- [ ] 댓글 메뉴(FNC-034), 댓글 좋아요 요청

### 후속 작업

- [x] 댓글 목록, 답글, 댓글 더 보기 (mock)
- [ ] 비슷한 분실물 목록
- [ ] 게시글 상세 API 연동, 더보기 메뉴 동작
- [ ] 즐겨찾기 API와 로그인 상태 연동(`useToggleFavorite`의 mock 요청 교체)
- [ ] 로그인 상태를 옮긴 뒤 로그인한 사용자는 모달 없이 채팅방으로 이동
- [ ] 등록 시각을 "6일 전" 같은 경과 시간 표기로 변경

## 사진 크게 보기 (Figma `FNC-029_게시글_상세조회_이미지 선택_PC`)

- [x] `chevron-left` 원본 SVG를 스프라이트에 등록하고, 캐러셀 이전 버튼을 `ChevronRight` 회전 대신 `ChevronLeft`로 바꾸기
- [x] `PostImageViewer`: 화면 전체 어두운 바탕, 닫기 버튼, 680px 사진 칸, 이전·다음 버튼, 점을 시안 좌표대로 배치
- [x] 캐러셀 사진을 누르면 지금 사진부터 뷰어로 열고, 뷰어에서 바꾼 사진을 캐러셀에도 남기기
- [x] Esc로 닫고 좌우 방향키로 사진 바꾸기, 열려 있는 동안 페이지 스크롤 막기
- [x] 번역: `PostImageCarousel` 네임스페이스에 뷰어 키를 ko, en 동시 추가
- [x] 채팅 사진에서도 쓰도록 `PostImageViewer`를 공통 `src/components/common/Modal/ImageViewerModal`로 옮기기
