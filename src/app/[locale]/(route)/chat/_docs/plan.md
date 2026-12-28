# chat 작업 계획

## 채팅 리스트 퍼블리싱 (PC)

Figma `FNC-036_채팅_채팅리스트_PC`(21242:185442)를 기준으로 한다. 왼쪽 440px 패널에 제목, 필터 칩(지역 선택, 최신순, 발견/분실), 채팅방 목록을 두고, 오른쪽에는 채팅방을 고르기 전 안내(대화할 채팅을 선택해 주세요)를 보여 준다. 채팅 API와 소켓은 아직 옮기지 않아 mock 데이터로 그린다. 타입과 문구는 FI-FE `chat` 라우트(`ChatItem`, `ChatRoomResponse`)를 따른다.

- [x] `chat-select-empty.svg`: 오른쪽 안내 아이콘. 목록이 비었을 때 쓰는 `chat-list-empty.svg`와 모양이 같고 색만 회색(사람 `#999`, 말풍선 `#bfbfbf`)이라 색을 바꿔 만들고 `ChatSelectEmpty`로 등록한다
- [x] `_types/ChatRoom`: FI-FE `ChatRoom` 응답 타입을 옮긴다
- [x] `src/mock/data/chat.data.ts`: 시안의 채팅방 6개
- [x] `_utils/formatChatSentAt`: 마지막 메시지 시각을 방금 전, N분 전, N시간 전, N일 전(7일 미만), `YYYY.MM.DD`로 나눈다
- [x] `_components/ChatListItem`: 프로필(26px)과 썸네일(50px)을 겹친 이미지, 닉네임, 안 읽은 수 배지, 주소와 시각, 마지막 메시지 한 줄. 탈퇴 회원과 사진 메시지 문구를 처리한다
- [x] `_components/ChatListPanel`: 제목, 필터 칩(공통 `Filter` small), 채팅방 목록 스크롤
- [x] `_components/ChatRoomEmpty`: 채팅방을 고르기 전 오른쪽 안내
- [x] `layout.tsx`, `page.tsx`: 메타데이터와 헤더 아래 전체 높이 두 칸 배치
- [x] 네임스페이스 정하기: `ChatLayout`, `ChatListPanel`, `ChatListItem`, `ChatRoomEmpty`
- [x] 하드코딩 대신 `useTranslations`, `getTranslations`로 구현
- [x] `src/messages/ko.json`, `en.json`에 키를 동시에 추가
- [x] `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인
- [x] `npm run test`, `npm run build` 통과
- [x] 필터 칩을 누르면 필터 모달(`FNC-036_채팅_필터_PC`)을 연다 (아래 섹션에서 처리)
- [x] 채팅 목록 빈 화면, 로딩 중, 불러오기 실패 토스트 (아래 섹션에서 처리)
- [ ] 채팅방을 고르면 오른쪽에 채팅방을 연다 (다음 작업)

## 지역 필터/정렬 퍼블리싱 (PC)

Figma `FNC-036_채팅_필터_PC`(21432:179401)의 필터 모달과, 필터를 적용한 칩 모양(`FNC-036_채팅_메시지, 상태, 시간 표시 영역` 시안의 짙은 칩)을 기준으로 한다. 모달 틀은 게시글 목록과 같아 공통 `FilterModal`(`refactor/filter-modal-common`)로 조립한다.

- [x] `_constants/CHAT_CONST`, `_types/ChatFilter`: 정렬(최신순, 오래된 순, 즐겨찾기 많은 순, 조회 많은 순)과 발견/분실(전체, 발견, 분실) 선택지, 기본값
- [x] `_types/ChatRoom`, mock: 발견/분실로 거르도록 게시글 종류(`postType`)를 더한다
- [x] `_components/ChatFilterModal`: 지역 검색, 정렬, 발견/분실 섹션(섹션 영역 높이 418px)
- [x] `_utils/filterChatRooms`: mock 목록을 지역, 발견/분실로 거르고 마지막 메시지 시각으로 정렬한다
- [x] `_components/ChatListPanel`: 칩을 누르면 모달을 열고, 기본값과 다르게 적용한 칩은 선택 상태로 바꾸고 문구를 고른 값으로 바꾼다
- [x] 네임스페이스 정하기: `ChatFilterModal`(공통 문구는 `FilterModal`)
- [x] `src/messages/ko.json`, `en.json`에 키를 동시에 추가
- [x] `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인
- [x] `npm run test`, `npm run build` 통과
- [ ] 채팅 API를 옮길 때 필터 값을 요청 쿼리로 넘기고, 즐겨찾기·조회 수 정렬을 연결한다

## 채팅 목록 빈 화면, 로딩 중, 불러오기 실패 (PC)

Figma `FNC-036_채팅_채팅목록_빈 화면_PC`(19624:191624), `FNC-036_채팅_채팅목록_로딩중_PC`(21222:55957), `FNC-036_채팅_채팅목록_토스트메시지_PC`(21222:56069)를 기준으로 한다. 세 화면 모두 제목과 필터 칩은 그대로 두고 목록 자리에만 안내를 그리며, 오른쪽은 안내 없이 회색 배경만 둔다. 불러오기에 실패하면 빈 화면과 함께 공통 토스트(error)를 띄운다. API가 없어 `?mock=empty|loading|error` 쿼리로 상태를 바꿔 본다.

- [x] `_components/ChatListState`: 목록 자리의 빈 화면(아이콘, 제목, 설명)과 로딩 중(스피너, 문구). 두 안내 모두 패널 위에서 410px 높이에 가운데가 오도록 같은 틀에 그린다
- [x] `_components/ChatListPanel`: `isLoading`, `isError`를 받아 목록 대신 안내를 그리고, 실패하면 토스트를 한 번 띄운다
- [x] `_components/ChatRoomEmpty`: 채팅방이 없거나 불러오는 중이면 안내 없이 회색 배경만 그린다
- [x] `page.tsx`: `mock` 쿼리로 빈 목록, 로딩 중, 실패 상태를 고른다
- [x] 네임스페이스 정하기: `ChatListState`, 토스트 문구는 `ChatListPanel.loadFailed`
- [x] `src/messages/ko.json`, `en.json`에 키를 동시에 추가
- [x] `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인
- [x] `npm run test`, `npm run build` 통과
- [ ] 채팅 목록 API(`useChatList`)를 옮길 때 `mock` 쿼리를 지우고 응답의 로딩·실패 상태를 넘긴다
