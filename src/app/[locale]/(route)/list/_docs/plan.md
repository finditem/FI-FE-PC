# list 작업 계획

## 게시글 목록 페이지 골격과 경찰청 칩 상태 퍼블리싱 (PC)

Figma `FNC-020_게시글_목록조회_경찰청 칩 클릭_PC`(19607:189294)를 기준으로 한다. 경찰청 목록은 FI-FE처럼 `/public-data` 라우트를 따로 두지 않고, 시안대로 `/list`에서 `?scope=police` 칩 쿼리로 보여 준다.

- [x] 라우트 레이아웃(공통 헤더)과 `page.tsx`, 메타데이터
- [x] 쿼리 파싱 유틸(`?type`, `?scope`, `?page`)과 링크 주소 유틸
- [x] 상단 배너: 찾길 + 경찰민원24 뱃지, 제목, 부제, 일러스트, 분실/발견 탭(개수 포함)
- [x] 검색창, 필터 버튼, 글쓰기 버튼 툴바(모양만)
- [x] 전체·우리동네·경찰청 칩(선택 상태 포함)
- [x] 경찰청 게시글 카드(썸네일, 경찰청 뱃지, 사진 수, 분실/발견·카테고리 태그, 제목, 주소, 등록일, 찜·조회 수)
- [x] 4열 카드 그리드와 페이지네이션
- [x] 아이콘(그리드, 위치, 경찰, 필터, 글쓰기, 더하기, 페이지네이션 화살표·말줄임)과 배너 이미지 추가
- [x] 메인홈 경찰청 배너 버튼을 `/list?scope=police`로 연결
- [x] 경찰청 게시글 mock 데이터(`src/mock/data/list.data.ts`)
- [x] 네임스페이스 이름 정하기: `ListPage`, `ListBanner`, `ListToolbar`, `ListScopeChips`, `PoliceListCard`, `ListPagination`
- [x] 하드코딩 대신 `t()`/`useTranslations`, `getTranslations`로 구현
- [x] `src/messages/ko.json`, `en.json`에 키를 동시에 추가
- [x] `npm run lint:i18n-literal`, `npm run check:i18n-keys` 로컬 실행해 통과 확인
- [x] Figma 시안과 나란히 캡처해 비교

### 후속 작업

- [ ] 전체·우리동네 칩 목록(요약 줄이 있는 일반 게시글 카드)
- [ ] 경찰청 유실물 API(`/public/lost`, `/public/found`) 연동과 페이지 이동
- [ ] 검색, 필터 패널, 글쓰기 메뉴
- [x] 헤더 위치 검색창을 게시글 목록 시안대로 변경(둥근 칸, 오른쪽 초록 검색 버튼)
- [ ] 로딩·실패 상태 (게시글 0개 상태는 아래 섹션에서 완료)
- [ ] 경찰청 게시글 상세 화면
- [ ] `test/list` 브랜치에 테스트와 스토리 추가

## 게시글이 없을 때의 검색 결과 없음 화면 퍼블리싱 (PC)

Figma 게시글 목록 `CON`(21242:183238)의 빈 목록 영역을 기준으로 한다. 아이콘은 Figma에서 SVG로 내려받는다.

- [x] `src/assets/empty-post-search.svg`: Figma `icon/file-edit-02`(21242:185115)를 SVG로 내려받아 기존 아이콘을 교체하고, 다른 아이콘과 겹치지 않게 id에 접두사를 붙인다
- [x] `_components/ListEmpty`: 높이 600px 영역 가운데에 아이콘(70px 틀), "검색 결과가 없습니다.", 안내 문구
- [x] `page.tsx`: 경찰청 게시글이 0개이거나 전체·우리동네 칩일 때 `ListEmpty`를 보여 주고, 쓰지 않게 된 `ListPage` 준비 중 문구를 지운다
- [x] 네임스페이스 정하기: `ListEmpty`
- [x] 하드코딩 대신 `useTranslations`로 구현
- [x] `src/messages/ko.json`, `en.json`에 키를 동시에 추가
- [x] `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인
- [x] `npm run test`, `npm run build` 통과
- [x] 빌드 결과를 띄워 Figma 값과 비교 (위치, 크기, 색)

## 게시글 0개 화면 퍼블리싱 (PC)

Figma `FNC-020_게시글_목록조회_게시글0개_PC`(19725:131639)를 기준으로 한다. 이미지는 Talk to Figma로 PNG 2배를 내보낸 뒤 무손실 WebP로 바꾼다.

- [x] `public/list/empty-no-posts.webp`: 캐릭터 이미지 틀(21044:147968, 142px)을 PNG 2배로 내보내 무손실 WebP로 바꾼다
- [x] `_components/ListEmpty`: `variant`로 게시글 0개(`noPosts`, 높이 400px, 이미지와 두 줄 문구)와 검색 결과 없음(`noResult`)을 나눈다
- [x] `page.tsx`: 게시글이 없으면 `noPosts`를 보여 준다. 검색어 쿼리가 아직 없어 `noResult`는 게시글 검색을 옮길 때 연결한다
- [x] 네임스페이스 정하기: 기존 `ListEmpty`의 키를 `noPostsTitle`, `noResultTitle`, `noResultDescription`으로 나눈다
- [x] 하드코딩 대신 `useTranslations`로 구현
- [x] `src/messages/ko.json`, `en.json`에 키를 동시에 추가
- [x] `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인
- [x] `npm run test`, `npm run build` 통과
- [x] 빌드 결과를 띄워 Figma 값과 비교 (위치, 크기, 색)
- [x] 게시글 검색을 옮길 때 검색어가 있으면 `noResult`를 보여 준다 (아래 정정 섹션에서 `?keyword`로 연결)

## 필터 여부에 따른 검색 placeholder (PC)

필터가 없으면 "제목, 내용, 주소를 입력해 주세요.", 필터가 걸려 있으면 "제목, 내용을 입력해 주세요."를 보여 준다.

- [x] `ListToolbar`: `hasFilter` prop으로 placeholder 문구를 고른다
- [x] `ListToolbar.searchPlaceholderFiltered` 키를 ko/en에 함께 추가
- [ ] 필터 쿼리를 연결할 때 `region`, `category` 등 필터 쿼리가 있으면 `page.tsx`에서 `hasFilter`를 켠다

## 필터 버튼과 필터 모달 퍼블리싱 (PC)

Figma `Filter` 컴포넌트 세트(21123:66044)의 기본·지역 검색·지역 선택 세 상태를 기준으로 한다. 필터 버튼을 누른 화면은 `FNC-020_게시글_목록조회_필터_PC`(21222:150809)로, 헤더까지 덮는 검정 50% 딤 위 화면 가운데에 띄운다. 툴바 필터 버튼은 Figma에서 `Button`이 아니라 `Filter` 인스턴스(48px, 모서리 10px)다.

- [x] 공통 `Filter`에 `size="large"`(툴바 버튼)와 `variant="filled"`(모달 선택지) 추가. 별도 브랜치 `design/filter-large`에서 만들어 이 브랜치에 가져온다
- [x] 초기화 아이콘(`icon/arrow-rotate-right-01`)을 SVG로 받아 스프라이트에 등록
- [x] `_components/ListFilterButton`: 툴바 필터 버튼을 `Filter size="large"`로 바꾸고, 누르면 필터 모달을 연다
- [x] 툴바 필터 버튼을 공통 `Button`(outlined, big, `gap={6}`, 아이콘 18px)으로 교체하고 `Filter`의 large 크기는 되돌린다. 간격 prop은 `design/button-gap`에서 가져온다
- [x] `_components/ListFilterModal`: `document.body` 포털, `bg-dimTransparent` 딤, 스크롤 잠금과 Esc·배경 클릭 닫기(`useModalLockAndEsc`, `useModalBackdrop`), 헤더(제목, 닫기), 지역·카테고리·찾음 여부·정렬 섹션, 초기화와 적용하기 버튼
- [x] `ListFilterModal/_internal/FilterRegionSearch`: 지역 검색창, 추천 지역 목록, 고른 지역 칩과 지우기 버튼
- [x] 지역 검색창을 공통 `InputSearch`(RHF 모드, `shape="pill"`)로 교체하고 입력값은 `useWatch`로 읽기
- [x] `ListFilterModal/_internal/FilterOptionGroup`: 섹션 제목과 `Filter variant="filled"` 선택지 묶음
- [x] 추천 지역 mock(`MOCK_LIST_REGION_SUGGESTIONS`)을 `src/mock/data/list.data.ts`에 추가
- [x] 네임스페이스 정하기: `ListFilterModal`
- [x] 하드코딩 대신 `useTranslations`로 구현
- [x] `src/messages/ko.json`, `en.json`에 키를 동시에 추가
- [x] `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인
- [x] 빌드를 띄워 Figma와 위치·크기 비교
- [ ] 지역 검색 API(VWorld)를 옮길 때 추천 지역 mock을 검색 결과로 바꾼다
- [ ] 적용하기를 누르면 필터 쿼리(`region`, `category`, `findStatus`, `sort`)로 목록을 다시 불러오고 `hasFilter`를 켠다

## 게시글 0개와 검색 결과 없음 화면 정정 (PC)

develop에는 게시글이 없을 때 검색 결과 없음 화면이 보이고 있다. Figma `FNC-020_게시글_목록조회_게시글0개_PC`(19725:131639)대로 게시글이 없으면 게시글 0개 화면을, 검색어가 있는데 결과가 없을 때만 검색 결과 없음 화면을 보여 준다. 게시글 0개 화면 자체는 위 섹션에서 만들었고, 이번에는 검색어 쿼리를 이어 둘을 나눈다.

- [x] `LIST_CONST`: 검색어 쿼리 이름 `LIST_KEYWORD_PARAM`(`keyword`) 추가
- [x] `parseListQuery`: `?keyword`를 앞뒤 공백을 지운 값으로 읽는다
- [x] `buildListHref`: 탭·칩·페이지를 옮겨도 검색어를 유지한다
- [x] `page.tsx`: 검색어가 있으면 `noResult`, 없으면 `noPosts`를 보여 준다
- [x] `npm run test`, `npm run build` 통과
- [ ] 검색창 입력값으로 `?keyword` 이동을 연결한다 (게시글 검색을 옮길 때)

## 글쓰기 메뉴 퍼블리싱 (PC)

Figma `글쓰기 Button`(21192:59003)의 열린 상태를 기준으로 한다. 글쓰기 버튼을 누르면 버튼 오른쪽 끝에 맞춰 4px 아래에 흰 메뉴(300px, 모서리 16px, 그림자 X0 Y0 B12 #000 4%)를 열고, 열린 동안 버튼은 눌린 초록(`#009e53`)으로 보인다. 아이콘은 Figma 공식 MCP 한도로 SVG를 받지 못해 모양이 같은 기존 `LostWriteBtn`, `FindWriteBtn`을 쓴다.

- [x] `lost-write-btn.svg`, `find-write-btn.svg`: 고정 회색(`#5D5D5D`)과 루트 `fill="none"`을 지워 `fill-brand-normal-default`로 칠할 수 있게 하고 스프라이트를 다시 만든다
- [x] `LIST_CONST`: 글쓰기 메뉴 항목(`LIST_WRITE_MENU`, 분실·발견과 아이콘)
- [x] `_components/ListWriteButton`: 글쓰기 버튼과 메뉴(54px 아이콘 틀, 제목, 설명), 다시 누르기·바깥 클릭·Esc로 닫기
- [x] `ListToolbar`: 글쓰기 버튼 자리를 `ListWriteButton`으로 바꾼다
- [x] 네임스페이스 정하기: `ListWriteButton`
- [x] 하드코딩 대신 `useTranslations`로 구현
- [x] `src/messages/ko.json`, `en.json`에 키를 동시에 추가
- [x] `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인
- [x] `npm run test`, `npm run build` 통과
- [x] 글쓰기 화면을 옮기면 메뉴 링크가 실제 화면으로 가는지 확인한다. 발견 글쓰기는 FI-FE와 같은 `/write/post?type=find`로 고쳤다
- [x] 발견했어요 글쓰기 전에 띄우는 경찰청 신고 안내 모달(FI-FE `FindWarningModal`)을 옮긴다

## 글쓰기 메뉴 항목 Hover 상태 (PC)

Figma `분실했어요 글쓰기`(20665:44795)의 `속성 1=Hover`를 기준으로 한다. 메뉴 항목에 마우스를 올리면 항목 전체 배경이 `#f5f5f5`(모서리 16px)로 바뀐다. 새 문구는 없다.

- [x] `ListWriteButton`: 메뉴 항목(`Link`)에 hover 배경 `bg-fill-neutral-strong-hover` 추가, 키보드 포커스(`focus-visible`)에도 같은 배경을 보여 준다
- [x] 로컬 화면에서 메뉴를 열고 항목 hover 모양을 Figma와 비교한다
- [x] `npm run test`, `npm run build` 통과

## 필터 버튼 적용 개수 배지와 스크롤바 구분선 제거 (PC)

Figma `PostFilter`의 `State=Selected, PC`(21359:67737)를 따른다. 필터 모달에서 기본값과 다르게 적용한 항목 수를 필터 버튼 배지로 보여 준다. 스크롤바 트랙 왼쪽 구분선은 시안에 없으므로 `pc-scrollbar`에서 지운다(사용자 요청).

- [x] `_components/ListFilterButton`: 기본값과 다른 항목(지역, 카테고리, 찾음 여부, 정렬) 수를 `PostFilter`의 `count`로 넘긴다
- [x] `src/utils/customStylePlugins`: `pc-scrollbar` 트랙의 왼쪽 구분선을 지우고 `pc-scrollbar-borderless`를 없앤다
- [x] `npm run test`, `npm run build` 통과
- [x] 빌드 결과를 띄워 필터를 고른 개수대로 배지 숫자가 바뀌고, 필터 모달 스크롤바 옆에 선이 없는지 확인

## 분실/발견 탭 인터랙션 (PC)

Figma `Lost Posts Tab`(20341:173254)의 상태(Default, hover, pressed, Selected, disabled)를 기준으로 한다. 지금 `ListBanner` 탭은 Default와 Selected만 있어 나머지 상태를 더한다. 새 문구는 없다.

- [x] `ListBanner`: 고르지 않은 탭에 hover(흰색 50% 배경, 라벨 `#333`, 개수 `#999`)와 pressed(`#f5f5f5` 배경, 같은 글자색)를 더하고, 키보드 포커스(`focus-visible`)에도 hover 모양을 보여 준다
- [x] `ListBanner`: 게시글 수가 0인 탭은 disabled(라벨·개수 `#d9d9d9`)로 그리고 이동하지 않는다. 지금 보고 있는 탭은 0이어도 Selected로 둔다
- [x] hover 배경은 `bg-fill-neutral-normal-hover` 흰 겹을 탭 위에 덮고 겹의 불투명도를 50%로 올려 그린다(누르는 동안은 겹을 숨긴다)
- [x] 로컬 화면에서 상태별 모양을 Figma와 비교한다
- [x] `npm run test`, `npm run build` 통과

## 글쓰기 버튼 Hover, Pressed, Disabled 상태 (PC)

Figma 글쓰기 버튼 컴포넌트(`State=Default/Hover/Pressed/Disabled`, 19725:125071~125093)를 따른다. Hover와 Pressed는 배경 `#009e53`, Pressed는 메뉴가 열린 모습이고, Disabled는 배경 `#6ed5a7`, 글자 `#c2f1d4`다. 프로토타입 인터랙션은 연결되어 있지 않다.

- [x] `_components/ListWriteButton`: Hover와 누르는 동안 `bg-fill-brand-strong-hover`, `-pressed`, 비활성 배경·글자 클래스를 추가한다
- [x] `npm run test`, `npm run build` 통과
- [x] 빌드 결과를 띄워 기본, Hover, 누름, 메뉴 열림 상태의 배경색 확인

## 발견했어요 글쓰기 전 확인 모달 (PC)

Figma `FNC-020_게시글_목록조회_글쓰기메뉴_PC`(21039:144603)의 `Confirm`(21502:68947)을 기준으로 한다. 글쓰기 메뉴에서 발견했어요 글쓰기를 누르면 바로 이동하지 않고 경찰청 신고를 먼저 안내하는 확인 모달을 띄운다. 모달은 공통 `ConfirmModal`과 모양이 같아 그대로 쓴다. 위 글쓰기 메뉴 섹션의 `FindWarningModal` 항목을 이 작업으로 처리한다.

- [x] `_components/ListWriteButton`: 발견했어요 항목은 링크 대신 버튼으로 두고 누르면 `ConfirmModal`을 연다. 글쓰기를 누르면 `/write/post?type=found`로 이동하고, 취소·배경 클릭·Esc는 모달만 닫는다
- [x] 네임스페이스는 기존 `ListWriteButton`을 쓰고 `foundWarningTitle`, `foundWarningContent` 키를 `ko.json`, `en.json`에 함께 추가한다(확인 버튼 문구는 기존 `label`)
- [x] `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인

## 범위 칩을 공통 Filter로 교체 (PC)

전체·우리동네·경찰청 칩은 `Link`에 클래스를 직접 써서 기본과 선택 상태만 있었다. 같은 모양의 공통 `Filter` 칩으로 바꿔 hover, pressed 상태를 함께 보여 준다(사용자 요청). 새 문구는 없다.

- [x] `Filter`: 선택되면 아이콘을 뒤집을지 정하는 `rotateIconOnSelected`(기본 `true`)를 추가한다
- [x] `_components/ListScopeChips`: `Filter`로 그리고 누르면 `router.push`로 `?scope`를 바꾼다. 아이콘은 뒤집지 않고, 고른 칩을 다시 누르면 이동하지 않는다
- [x] `npm run test`, `npm run build` 통과

## 필터 모달을 공통 컴포넌트로 분리

채팅 필터 모달(`FNC-036_채팅_필터_PC`)이 게시글 목록 필터 모달과 틀이 같아, 목록 전용이던 틀과 섹션을 공통 컴포넌트로 올린다. 화면은 바뀌지 않는다.

- [x] `src/components/common/Modal/FilterModal`: 헤더, 섹션 스크롤 영역, 초기화·적용하기 버튼, 포털과 딤을 `FilterModal`로 분리한다
- [x] `ListFilterModal/_internal`의 `FilterRegionSearch`, `FilterOptionGroup`을 `FilterModal` 아래로 옮겨 공통으로 export한다
- [x] 공통 문구(닫기, 지역, 지역 검색, 초기화, 적용하기)는 `FilterModal` 네임스페이스로 옮기고, `ListFilterModal`에는 제목과 목록 섹션 문구만 남긴다
- [x] `ListFilterModal`: `FilterModal`로 다시 조립한다
- [x] `npm run check:i18n-keys`, `npm run test`, `npm run build` 통과
