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
- [ ] 채팅방을 고르면 오른쪽에 채팅방을 연다 (아래 섹션에서 처리)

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

## 채팅방 틀 퍼블리싱 (PC)

Figma `FNC-036_채팅_메시지, 상태, 시간 표시 영역 / 분실물_PC`(21242:186285)와 `/ 발견물_PC`(21242:186911)를 기준으로 한다. 목록에서 채팅방을 고르면(`?roomId=`) 오른쪽 1000px에 상대 프로필 헤더, 게시글 정보 줄, 아직 메시지가 없을 때의 안내, 메시지 입력창을 그린다. 메시지 목록은 다음 작업(`FNC-036_채팅_입력_PC`)에서 이 틀 안에 채운다. 타입과 문구는 FI-FE `chat/[postId]` 라우트(`ChatRoomHeader`, `EmptyChatRoom`, `InputChat`)를 따른다.

- [x] `_types/ChatRoom`, mock: 헤더에 보여 줄 게시글 제목(`title`)을 더한다
- [x] `_components/ChatListItem`: 고른 채팅방은 Figma처럼 회색 배경으로 표시한다
- [ ] `_components/ChatRoomHeader`: 상대 프로필(40px)과 닉네임, 오른쪽 더보기 버튼(메뉴는 후속 작업), 게시글 썸네일(40px)과 분실/발견 칩, 제목, 주소. 게시글 줄은 게시글 상세로 이동한다
- [x] `_components/ChatRoomIntro`: 메시지가 없을 때 게시글 종류에 맞는 아이콘과 안내 두 줄
- [x] `_components/ChatInput`: 사진 버튼, 내용에 맞춰 늘어나는 입력칸(최대 120px), 전송 버튼. 내용이 없으면 전송 버튼을 끄고, Enter로 보내고 Shift+Enter로 줄을 바꾼다
- [x] `_components/ChatRoomPanel`, `page.tsx`: 고른 채팅방이 있으면 오른쪽에 채팅방을, 없으면 지금처럼 안내를 그린다
- [x] 네임스페이스 정하기: `ChatRoomHeader`, `ChatRoomIntro`, `ChatInput`
- [x] `src/messages/ko.json`, `en.json`에 키를 동시에 추가
- [x] `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인
- [x] `npm run test`, `npm run build` 통과
- [x] 메시지 목록(말풍선, 날짜 구분, 보낸 시각, 번역 버튼) (아래 섹션에서 처리)
- [x] 더보기 메뉴(신고하기, 채팅방 나가기) (아래 섹션에서 처리)
- [ ] 사진 전송, 메시지 전송 소켓 연결 (후속 작업)

## 채팅방 메시지 목록 퍼블리싱 (PC)

Figma `FNC-036_채팅_입력_PC`(21242:188426)를 기준으로 한다. 채팅방 틀(`design/chat-room-layout`)의 메시지 영역에 날짜 구분과 말풍선 목록을 그린다. 메시지 API가 없어 mock으로 그리고, 메시지가 없는 채팅방은 지금처럼 안내를 보여 준다. 구조와 색은 FI-FE `ChatRoomMain`(`ChatBox`, `ChatDateDivider`, `ExpandableMessageBubble`)을 따른다.

- [x] `_types/ChatMessage`: FI-FE `ChatMessage`에서 글 메시지에 필요한 값을 옮긴다
- [x] `src/mock/data/chat.data.ts`: 내 사용자 id와 시안의 메시지 7개(1번 채팅방)
- [x] `_utils/getChatDateParts`, `_utils/formatChatTime`: 날짜 구분(`2025. 10. 07 화요일`)과 보낸 시각(`10:10`)
- [x] `_components/ChatMessageList`: 날이 바뀔 때마다 날짜 구분을 넣고, 메시지 사이 16px 간격으로 쌓는다. 처음에 가장 아래 메시지가 보이도록 아래부터 쌓는다
- [x] `ChatMessageList/_internal/ChatMessageItem`: 내 메시지는 오른쪽 초록, 상대 메시지는 왼쪽 흰색 말풍선(최대 360px)과 번역 버튼, 보낸 시각
- [x] `_components/ChatRoomPanel`, `page.tsx`: 메시지가 있으면 목록을, 없으면 안내를 그린다
- [x] 네임스페이스 정하기: `ChatMessageList`
- [x] `src/messages/ko.json`, `en.json`에 키를 동시에 추가
- [x] `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인
- [x] `npm run test`, `npm run build` 통과
- [ ] 메시지 번역, 사진 메시지, 이전 메시지 무한 스크롤, 긴 메시지 접기 (후속 작업)

## 상대방이 나간 채팅방, 탈퇴한 회원 (PC)

Figma `FNC-036_채팅_상대방이 나간 채팅방_PC` 두 장(21266:63456, 21266:63967)을 기준으로 한다. 메시지 목록 아래에 상태 안내를 띄우고, 탈퇴한 회원이면 입력 줄을 끈다.

- [x] `_types/ChatRoom`, mock: 상대가 나갔는지(`hasLeft`)를 더하고, 3번(나감)과 4번(탈퇴) 채팅방에 메시지를 넣는다
- [x] `_components/ChatMessageList`: 마지막 메시지 아래에 안내(`endNotice`)를 띄운다
- [x] `_components/ChatRoomPanel`: 나감이면 '상대방이 채팅방을 나갔습니다.', 탈퇴면 '상대방이 탈퇴한 회원입니다.'를 넘기고, 탈퇴면 들어올 때 경고 토스트를 띄운다
- [x] `_components/ChatInput`: 탈퇴한 회원이면 Figma대로 안내 문구와 전송 버튼을 연한 색으로 그린다
- [x] 네임스페이스 정하기: `ChatRoomPanel`, 입력 안내는 `ChatInput.placeholderWithdrawn`을 Figma 문구로 바꾼다
- [x] `src/messages/ko.json`, `en.json`에 키를 동시에 추가
- [x] `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인
- [x] `npm run test`, `npm run build` 통과
- [ ] 채팅방 API를 옮길 때 나감·탈퇴 여부를 응답 값으로 바꾼다 (후속 작업)

## 사진 고르기 (PC)

Figma `FNC-036_채팅_사진 전송 (OS 이미지 업로드)_PC`(21242:214537), `(선택중)_PC`(21242:215768)를 기준으로 한다. 첫 시안의 사진 보관함·사진 찍기·파일 선택 메뉴는 휴대폰 OS 메뉴라, PC에서는 브라우저 파일 선택 창을 연다.

- [x] `_constants/CHAT_CONST`: 한 번에 고를 수 있는 사진 수(5장)
- [x] `ChatInput/_internal/ChatImageTray`: '사진 N / 5', 모두 지우기, 100px 썸네일(번호 원으로 보낼 사진 표시), 사진 추가 칸
- [x] `_components/ChatInput`: 사진 버튼으로 파일 선택 창을 열고, 고른 사진을 펼치고, 전송 버튼을 '사진 N장 전송'으로 바꾼다. 5장을 넘거나 사진이 아닌 파일은 붙이지 않고 경고 토스트를 띄운다
- [x] 네임스페이스 정하기: `ChatImageTray`, 전송 문구와 경고는 `ChatInput`
- [x] `src/messages/ko.json`, `en.json`에 키를 동시에 추가
- [x] `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인
- [x] `npm run test`, `npm run build` 통과
- [ ] 사진 전송 API 연결 (후속 작업)

## 사진 메시지 (PC)

Figma `FNC-036_채팅_사진 전송 (전송)_PC`(21242:216117, 21242:216492), `(전송실패)_PC`(21242:216744)를 기준으로 한다.

- [x] `_types/ChatMessage`: 메시지 종류(`messageType`), 사진 주소(`imageUrls`), 화면 전송 상태(`status`)를 더한다
- [x] mock: 1번 채팅방에 보낸 사진 5장, 5번 채팅방에 실패한 사진과 보내는 중인 사진
- [x] `ChatMessageList/_internal/ChatImageGroup`: 360px 안에 줄마다 나눈 사진(5장은 2장과 3장), 보내는 중이면 흐린 사진과 로딩, 실패면 흐린 사진과 다시 보내기 버튼
- [x] `ChatMessageList/_internal/ChatMessageItem`: 사진 메시지는 번역 버튼 없이 시각만 두고, 실패하면 시각 자리에 '전송실패'
- [x] 네임스페이스 정하기: `ChatImageGroup`, '전송실패'는 `ChatMessageList.sendFailed`
- [x] `src/messages/ko.json`, `en.json`에 키를 동시에 추가
- [x] `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인
- [x] `npm run test`, `npm run build` 통과
- [x] 시안 대조 수정: 사진 옆 시각과 '전송실패'를 사진에서 8px 띄우고, 다시 보내기 아이콘을 Figma `arrow-rotate-left-02` SVG(`ArrowRotateLeft`)로, 로딩 아이콘을 회색 `LoadingGray`로 바꾼다
- [ ] 사진을 누르면 크게 보는 창(FI-FE `ImageViewerModal`), 다시 보내기 연결 (후속 작업)

## 채팅방 더보기 메뉴와 나가기 (PC)

Figma `FNC-036_채팅_신고하기_PC`(21242:218674), `FNC-036_채팅_채팅방나가기_PC`(21502:69539)를 기준으로 한다. 헤더 더보기 버튼으로 공통 `KebabMenu` small을 열고, 채팅방 나가기는 공통 `ConfirmModal`로 확인한다.

- [x] `ChatRoomHeader/_internal/ChatRoomMenu`: 더보기 버튼, 메뉴(차단·신고하기, 채팅방 나가기), 바깥 클릭과 Esc로 닫기
- [x] 채팅방 나가기 확인 모달: 아니요는 닫기, 나가기는 채팅방을 닫고 목록만 남기기
- [x] 네임스페이스 정하기: `ChatRoomMenu` (`ChatRoomHeader.menu`는 옮긴다)
- [x] `src/messages/ko.json`, `en.json`에 키를 동시에 추가
- [x] `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인
- [x] `npm run test`, `npm run build` 통과
- [ ] 차단·신고하기: 신고 모달(`design/report-modal`)과 차단 모달이 들어오면 신고·차단 선택 시트를 연다 (후속 작업)
- [x] 시안 대조 수정: 더보기 버튼 아이콘을 18px `Information`을 키워 쓰던 것에서 Figma `icon/alert-circle` SVG(`AlertCircle`, 24px)로 바꾼다
- [ ] 채팅방 나가기 API 연결 (후속 작업)

## 분실물 찾기 완료 (PC)

Figma `FNC-039_채팅_찾음완료_PC` 두 장(21534:160411, 21606:65587)을 기준으로 한다. 내 게시글 채팅방의 더보기 메뉴에 '분실물 찾기 완료'를 더하고, 누르면 후기를 남길지 묻는다.

- [x] `_types/ChatRoom`, mock: 내 게시글인지(`isMine`)를 더하고 2번 채팅방을 내 게시글로 둔다
- [x] `ChatRoomMenu`: 내 게시글이면 아이콘이 있는 medium 메뉴(분실물 찾기 완료, 차단·신고하기, 채팅방 나가기)를 연다
- [x] 찾기 완료를 누르면 후기 모달(나중에, 후기 남기기)을 열고 메뉴에서 그 항목을 뺀다
- [x] `src/messages/ko.json`, `en.json`에 `ChatRoomMenu` 키를 동시에 추가
- [x] `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인
- [x] `npm run test`, `npm run build` 통과
- [x] 시안 대조 수정: 메뉴 아이콘 색을 Figma에 맞춘다. `check-broken`은 #009e53에서 #00b76e로, `logout`은 #ff4242에서 #ff383c로 바꾼다. 두 아이콘은 이 메뉴에서만 쓴다
- [ ] 찾기 완료 API 연결, 후기 남기기에서 후기 작성 화면(FNC-040)으로 이동 (후속 작업)

## 게시글 줄 되찾음 칩 (PC)

Figma `FNC-036_채팅_입력_찾았음_PC`(21242:211684)를 기준으로 한다. 게시글이 찾았음 상태면 게시글 줄의 분실/발견 칩 뒤에 회색 '되찾음' 칩을 붙인다.

- [x] `_types/ChatRoom`: 게시글 상태(`postInfo.postStatus`)를 더한다
- [x] mock: 3번 채팅방 게시글을 찾았음 상태로 둔다
- [x] `_components/ChatRoomHeader`: '되찾음' 칩(높이 18px, `bg-toast`, 흰 글자, 좌우 4px)
- [x] 네임스페이스 정하기: `ChatRoomHeader.recovered`
- [x] `src/messages/ko.json`, `en.json`에 키를 동시에 추가
- [x] `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인
- [x] `npm run test`, `npm run build` 통과
- [ ] 채팅방 API를 옮길 때 게시글 상태를 응답 값으로 바꾸고, 찾기 완료 후 칩을 바로 붙인다 (후속 작업)
