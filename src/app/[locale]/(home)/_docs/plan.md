# (home) 작업 계획

## 메인홈 레이아웃과 정적 UI 퍼블리싱 (PC)

Figma(🎨 Desktop > 메인홈): https://www.figma.com/design/BnMhrCOz7goLFef2jr8Zpf/찾길-v2.0?node-id=19234-13352

공통 헤더, 왼쪽 패널(분실/발견 등록 카드, 동네 분실물 보관함, 경찰청 배너, 동네 장소)과 오른쪽 지도 영역의 자리를 만든다. 게시글·장소 API, 네이버 지도, 검색, 찜, 경찰청 유실물 화면은 데이터 레이어와 지도 설정이 필요해 이번 범위에서 제외하고, 카드 목록은 `src/mock/data`의 mock 데이터로 그린다.

### 공통 코드

- [x] 아이콘(헤더 로고, 알림, 마이페이지, 번역, 원형 화살표, 긴 화살표, 장소 찜)과 이미지(분실·발견 일러스트, 경찰청 로고, 국기)를 추가한다.
- [x] 래스터 이미지(분실·발견 일러스트, 경찰청 로고, 국기, 장소 정보 마커, 시계)는 Talk to Figma로 노드를 PNG 2배 내보내기한 뒤 무손실 WebP로 바꿔 `public/main`, `public/header`에 둔다.
- [x] `pc-scrollbar` 유틸리티: 회원가입 약관 모달과 홈 패널이 함께 쓰는 Figma 스크롤바
- [x] `src/components/layout/Header`: 로고, 탭(홈/게시글 목록/채팅), 검색창, 언어 선택 메뉴, 알림, 마이페이지
- [x] `src/mock/data/home.data.ts`: 동네 분실물 6개, 동네 장소 3개

### 라우트

- [x] `layout.tsx`, `page.tsx`: 헤더 아래 왼쪽 패널(634px, 스크롤)과 지도 영역으로 나눈다. 기존 `[locale]/page.tsx` 자리 표시 화면을 대체한다.
- [x] `_components/LostFindActions`: 분실했어요, 발견했어요 카드
- [x] `_components/NeighborhoodItemSection`, `_components/HomeItemCard`: 동네 분실물 보관함 제목, 더보기, 카드 3열
- [x] `_components/PoliceBanner`: 경찰청 분실물 배너와 버튼
- [x] `_components/NeighborhoodPlaceSection`, `_components/HomePlaceCard`: 제목, 종류 필터 칩, 장소 카드 가로 스크롤, 다음 버튼
- [x] `_components/HomeMapArea`: 지도 자리

### 번역

- [x] 네임스페이스 정하기: `Header`, `HeaderLanguageMenu`, `LostFindActions`, `NeighborhoodItemSection`, `HomeItemCard`, `PoliceBanner`, `NeighborhoodPlaceSection`, `HomePlaceCard`, `HomeMapArea`
- [x] 하드코딩 대신 `useTranslations`로 구현
- [x] `src/messages/ko.json`, `en.json`에 키를 동시에 추가
- [x] `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인

### 검증

- [x] `npm run test`, `npm run build` 통과
- [x] 빌드 결과를 띄워 헤더와 왼쪽 패널을 Figma 값과 비교 (위치, 크기, 색, 글꼴)

### 후속 작업 (별도 PR)

- [ ] 네이버 지도, 핀, 지도 위 필터 칩, 내 위치·확대 버튼
- [ ] 게시글·장소 API 연동으로 mock 데이터 교체, 빈 화면과 로딩 상태
- [ ] 헤더 검색(최근 검색, 자동 완성), 알림·마이페이지 연결, 로그인 상태별 헤더
- [ ] `test/home`: 헤더와 홈 섹션 테스트, 스토리

## 메인홈 로딩 중 퍼블리싱 (PC)

Figma `FNC-001-1_홈_지도화면_로딩중_PC`(19499:116564)를 기준으로 한다. 왼쪽 패널의 분실·발견 카드, 경찰청 배너, 섹션 제목과 장소 칩은 그대로 두고 동네 분실물 카드 6개와 동네 장소 카드 3개를 스켈레톤으로, 지도 영역을 로딩 아이콘과 "페이지 로딩 중..." 문구로 바꾼다. API가 아직 없으므로 라우트의 `loading.tsx`에서 이 화면을 보여 준다.

- [x] `_components/HomeSidePanel`: `page.tsx`의 왼쪽 패널 마크업을 옮기고, 게시글·장소 목록이 없으면 스켈레톤을 보이도록 `loading.tsx`와 함께 쓴다
- [x] `_components/NeighborhoodItemSection/_internal/HomeItemCardSkeleton`: 170x218 카드(썸네일 132px, 글줄 3개) 스켈레톤, `items`가 없으면 6개를 그린다
- [x] `_components/NeighborhoodPlaceSection/_internal/HomePlaceCardSkeleton`: 216px 카드(썸네일 196px, 글줄 3개) 스켈레톤, `places`가 없으면 3개를 그린다
- [x] `_components/HomeMapArea`: `isLoading`이면 흰 배경 가운데에 로딩 아이콘(30px)과 "페이지 로딩 중..."을 보인다
- [x] `loading.tsx`: 스켈레톤 패널과 지도 로딩 상태
- [x] 네임스페이스 정하기: 기존 `NeighborhoodItemSection`, `NeighborhoodPlaceSection`, `HomeMapArea`에 키를 추가한다
- [x] 하드코딩 대신 `useTranslations`로 구현
- [x] `src/messages/ko.json`, `en.json`에 키를 동시에 추가
- [x] `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인
- [x] `npm run test`, `npm run build` 통과
- [x] 빌드 결과를 띄워 Figma 값과 비교 (위치, 크기, 색)

## 지도 위 칩과 장소 목록 퍼블리싱 (PC)

Figma `FNC-005_홈_마커게시글요약_팝업_PC`(20105:35963)를 기준으로 한다. 지도 영역 왼쪽 위에 분실물, 발견물, 팝업, 카페, 맛집 칩을 띄우고, 팝업·카페·맛집 칩을 누르면 왼쪽 패널을 장소 목록으로 바꾼다. 쿼리는 FI-FE `MainSearchChipList`와 같은 `?place=`, `?feed=post&post-type=`를 쓴다.

- [x] `public/main/MainSearchChip`: FI-FE의 칩 아이콘 SVG 5개를 가져온다
- [x] `_constants/HOME_CONST.ts`: `MAP_FILTER_CHIPS`, `PLACE_FILTER_PARAM`, `PLACE_FILTER_TO_TYPE`, `FEED_PARAM`, `POST_TYPE`, `PLACE_STATUS_LABEL_KEY`
- [x] `_components/HomeMapFilterChips`: 칩 UI와 선택 상태, 같은 칩을 다시 누르면 해제
- [x] `_components/PlaceFilterPanel`: 고정 상단(제목, 개수 문구)과 스크롤되는 장소 목록, 빈 목록 안내
- [x] `_components/PlaceFilterPanel/_internal/PlaceFilterListItem`: 썸네일 106px, 이름, 주소, 역 거리, 운영 상태, 운영 기간·시간, 찜 버튼
- [x] `src/mock/data/home.data.ts`: `MOCK_HOME_FILTER_PLACES`(팝업 5개, 카페 1개, 맛집 1개)
- [x] `page.tsx`: `?place=`가 있으면 왼쪽 패널을 장소 목록으로 바꾼다
- [x] 네임스페이스 정하기: `HomeMapFilterChips`, `PlaceFilterPanel`, `PlaceFilterListItem`
- [x] 하드코딩 대신 `useTranslations`로 구현
- [x] `src/messages/ko.json`, `en.json`에 키를 동시에 추가
- [x] `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인
- [x] `npm run test`, `npm run build` 통과
- [x] 빌드 결과를 띄워 Figma 값과 비교 (위치, 크기, 색)

### 후속 작업

- [ ] 분실물·발견물 칩을 눌렀을 때의 왼쪽 패널 (시안 확인 필요)
- [ ] 장소 목록 상단의 모두보기·카테고리·기간·상태 필터 (시안에서 가려져 있어 확인 필요)
- [ ] 장소 API 연동, 찜 연결, 로딩·오류 상태

## 동네 분실물 보관함 더보기 게시글 목록 퍼블리싱 (PC)

Figma(🎨 Desktop > 메인홈 > 마커게시글요약): 모두보기 `20597:61744`, 카테고리 드롭다운 `20898:56139`, 카테고리 선택 `20898:56884`

동네 분실물 보관함의 더보기를 누르면 왼쪽 패널이 게시글 목록으로 바뀐다. FI-FE의 `PostTypeSheetContent`처럼 `?feed=post`로 목록을 열고 `?category`로 카테고리를 거른다. 지도 위 칩, 핀, 분실물·발견물 칩 필터, 게시글 API와 무한 스크롤은 이번 범위에서 제외하고 목록은 mock 데이터로 그린다.

### 공통 코드

- [x] `src/mock/data/home.data.ts`: 게시글 목록 mock(주소, 요약, 찜·조회 수, 새 글 여부 포함)

### 라우트

- [x] `_types/HomeItem.ts`: 목록 한 줄 값 `HomeFeedPost` 타입 추가
- [x] `_constants/HOME_CONST.ts`: `feed`, `category` 쿼리 이름과 카테고리 순서 상수 추가
- [x] `_hooks/useHomeFeedQuery`: 목록 열림 여부와 선택 카테고리를 쿼리에서 읽고 바꾸는 훅
- [x] `_components/HomePanel`: 쿼리에 따라 기본 패널과 게시글 목록 패널을 바꿔 보여 주는 왼쪽 패널
- [x] `_components/PostFeedPanel`: 제목, 모두보기·카테고리 칩, 게시글 목록(스크롤)
- [x] `_components/PostFeedPanel/_internal/CategoryFilter`: 카테고리 칩과 드롭다운(전체 + 카테고리 7종)
- [x] `_components/PostFeedPanel/_internal/PostFeedItem`: 썸네일, 분실/발견·카테고리 태그, 새 글 뱃지, 제목, 주소·날짜, 요약, 찜·조회 수
- [x] `NeighborhoodItemSection` 더보기 링크를 `/list`에서 `?feed=post`로 변경
- [x] `page.tsx`: 왼쪽 패널을 `HomePanel`로 감싸고 `useSearchParams`용 Suspense 경계 추가

### 번역

- [x] 네임스페이스 정하기: `PostFeedPanel`, `PostFeedItem`
- [x] 하드코딩 대신 `useTranslations`로 구현
- [x] `src/messages/ko.json`, `en.json`에 키를 동시에 추가
- [x] `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인

### 검증

- [x] `npm run test`, `npm run build` 통과
- [x] 빌드 결과를 띄워 목록, 카테고리 드롭다운, 카테고리 선택 상태를 Figma와 비교

### 시안 재검수 (숨김 처리된 Figma 속성 반영)

- [x] 위쪽 영역 아래 구분선 제거(Figma에서 숨김)
- [x] 칩 3상태: 모두보기는 기본 어두운 배경, 드롭다운을 열면 흰 배경과 테두리, 카테고리를 고르면 회색 배경. 카테고리 칩은 흰 배경과 테두리, 고르면 어두운 배경과 위쪽 화살표
- [x] 칩 테두리를 안쪽 outline으로 그려 칩 크기를 시안(81px, 97px)과 맞춤
- [x] 선형 캐럿(`CaretDown`)과 둥근 별(`ItemStar`) 아이콘 추가, 스프라이트 재생성
- [x] 드롭다운 항목 사이 흰 구분선
- [x] 게시글: 인기 글 뱃지(H), 사진 배경 #eaeaea, 사진 없을 때 흰 카테고리 아이콘, 197px 높이, 줄 높이를 Figma 텍스트 박스(25px, 20px)에 맞춤, 주소와 날짜를 `·` 문자로 연결
- [x] mock 앞 4개를 시안 예시 값과 같게 바꾸고 시안 휴대폰 사진을 `public/mock`에 무손실 WebP로 추가
- [x] 시안 3종(모두보기, 드롭다운, 카테고리 선택)과 구현 화면을 같은 크기로 캡처해 나란히 비교하고 요소 좌표를 측정해 1px 안으로 맞춤

### 후속 작업 (별도 PR)

- [ ] 게시글 API(`/main/posts/search-location`) 연동, 무한 스크롤, 로딩·오류 상태
- [ ] 지도 위 분실물·발견물 칩으로 목록을 여는 흐름(`?post-type`)
- [ ] `test/home`: 게시글 목록 패널 테스트, 스토리

### develop 최신화 (2026-12-21)

develop의 `page.tsx`가 서버에서 `searchParams`를 읽어 마커 요약, 장소 목록, 기본 패널(`HomeSidePanel`)을 고르는 구조로 바뀌어, 게시글 목록도 같은 방식으로 고르도록 맞춘다.

- [x] `page.tsx`: `?feed=post`면 `PostFeedPanel`을 보여 준다(마커 요약, 장소 목록 다음 순서). `HomePanel`과 Suspense 경계는 지운다.
- [x] `HOME_CONST.ts`: develop에서 함께 추가된 `FEED_PARAM`, `FEED_PARAM_VALUE` 중복 선언을 하나로 합친다.
- [x] 아이콘 manifest에 develop 아이콘과 `CaretDown`을 함께 두고 스프라이트를 다시 만든다.
- [x] `npm run test`, `npm run build` 통과, 목록 패널이 이전과 같게 보이는지 확인

## 위치 검색 후 화면 퍼블리싱 (PC)

Figma 메인홈 `FNC-003-4_홈_위치검색_검색 후_PC`(20891:79985), `FNC-003-4_홈_위치검색_분실물 0개_PC`(20546:233567)를 기준으로 한다. 헤더 위치 검색에서 주소를 고르면 `/?search=주소`로 이동하고, 왼쪽 패널은 게시글 목록(`PostFeedPanel`)으로 바뀐다. 검색한 위치에 게시글이 없으면 목록 자리에 안내와 분실·발견 등록 버튼을 보여 준다. 게시글 API가 없어 결과는 mock 게시글을 주소로 걸러 만든다. 헤더 검색 드롭다운(`HeaderSearch`)과 게시글 목록 패널 브랜치 위에 쌓는다.

- [x] `_constants/HOME_CONST.ts`: `SEARCH_PARAM`(헤더 `HeaderSearch`와 같은 `search`)
- [x] `_utils/filterPostsBySearch`: 검색어에 든 구 이름(없으면 검색어 전체)이 주소에 들어간 mock 게시글만 남긴다
- [x] `page.tsx`: `?search=`가 있으면 검색 결과로 `PostFeedPanel`을 연다(마커 요약, 장소 목록 다음, 더보기 목록보다 먼저)
- [x] `_components/PostFeedPanel`: `isSearchResult`이고 게시글이 없으면 빈 검색 안내를 보여 주고, 제목·부제와 모두보기 칩을 Figma 분실물 0개 시안대로 바꾼다
- [x] `_components/PostFeedPanel/_internal/SearchEmpty`: 느낌표 아이콘(54px), 안내 제목·설명, 분실한·발견한 물건 등록하기 버튼(350x78)
- [x] `src/mock/data/search.data.ts`: 검색 결과가 보이도록 노원구 주소 자동 완성 mock 추가
- [x] 네임스페이스 정하기: 기존 `PostFeedPanel`에 `searchEmpty` 키를 추가한다
- [x] 하드코딩 대신 `useTranslations`로 구현
- [x] `src/messages/ko.json`, `en.json`에 키를 동시에 추가
- [x] `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인
- [x] `npm run test`, `npm run build` 통과
- [x] 임시 서버에서 검색 후, 분실물 0개 화면을 Figma와 비교

## 마커 게시글 요약 카드 퍼블리싱 (PC)

Figma `메인홈 컴포넌트(DESKTOP)`의 Post 영역 `List Container`(20093:153838)를 따른다. 마커 게시글 요약의 스켈레톤 자리에 게시글 카드를 그리고, 마우스를 올리면 배경을 `#f5f5f5` 70%(`fill-neutral-subtle-hover`)로 바꾼다. 구성은 공통 `PostListItem`과 같지만 썸네일이 왼쪽(137px)이고 진행 상태 대신 분실/발견 칩을 쓴다. Figma에 마이페이지 변형도 있어 여러 화면에서 쓰므로 공통 `src/components/domain/PostListCard`로 만든다(사용자 결정).

- [x] `src/components/domain/PostListCard/PostListCardTypes.ts`: 카드 한 장의 값(분실/발견, 카테고리, 제목, 장소, 등록일, 요약, 썸네일, 사진 수, 찜·조회 수, NEW/HOT)
- [x] `src/mock/data/home.data.ts`: `MOCK_HOME_MARKER_POSTS`
- [x] `src/components/domain/PostListCard`: 썸네일, 칩, 뱃지와 제목, 장소·등록일, 요약, 찜·조회 수, Hover 배경
- [x] `_components/MarkerPostSummary`: `posts`가 없으면 스켈레톤, 있으면 카드 목록
- [x] `page.tsx`: 마커를 고르면 mock 게시글을 넘긴다
- [x] 네임스페이스 정하기: `PostListCard`
- [x] 하드코딩 대신 `useTranslations`로 구현
- [x] `src/messages/ko.json`, `en.json`에 키를 동시에 추가
- [x] `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인
- [x] `npm run test`, `npm run build` 통과
- [x] 빌드 결과를 띄워 Figma 값과 비교 (크기, 색, Hover 배경)

### 후속 작업

- [x] 사진 없는 썸네일 타일 배경을 Figma대로 `#efefef`로 바꾼다. 공통 `ListItemImage`에 `tileClassName`을 추가하고 기본값은 그대로 둔다
- [ ] 마커 게시글 요약 API 연동, 빈 화면

## 메인홈 컴포넌트 인터랙션 (PC)

Figma `메인홈 컴포넌트(DESKTOP)`(18801:99438)의 상태 변형과 프로토타입 인터랙션을 따른다. Hover 그림자는 shadow2이고, Pressed는 Default와 같은 모습이다. 분실했어요 제목이 Hover/Pressed에서 검정으로 바뀌는 부분은 시안 실수로 보고 두 카드 모두 #333을 유지한다(사용자 확인).

- [x] `LostFindActions`: Hover에 shadow2, 누르는 동안 그림자 없음
- [x] `HomeItemCard`: Hover에 shadow2, 누르는 동안 기본 그림자
- [x] `PoliceBanner`: 경찰청 유실물 보기 버튼 Hover에 테두리 #adadad, 글자 #000
- [x] `HomePlaceCard/_internal/PlaceFavoriteButton`: 찜 버튼을 누르면 빨간 하트로 바뀌며 크게 튀어 올랐다 돌아오고, 다시 누르면 회색으로 돌아간다
- [x] `npm run test`, `npm run build` 통과
- [x] 빌드 결과를 띄워 상태별 그림자, 색, 하트 동작 확인

### 후속 작업

- [ ] 마커 게시글 요약 목록 카드(List Container)의 Hover 배경. 카드가 아직 없어 카드를 퍼블리싱할 때 함께 넣는다

## 게시글 목록 패널 카드를 PostListCard로 합치기 (PC)

동네 분실물 보관함 더보기 게시글 목록(`PostFeedPanel`)의 `PostFeedItem`은 공통 `PostListCard`와 같은 Figma List Container 카드다. 같은 카드가 두 벌이라 `PostListCard`로 합치고, 게시글 목록 패널에도 Hover 배경이 들어가게 한다.

- [x] `src/mock/data/home.data.ts`: `MOCK_HOME_FEED_POSTS`를 `PostListCardPost` 모양으로 바꾼다(사진 없음은 `null`, 사진 수 추가)
- [x] `_types/HomeItem.ts`: `HomeFeedPost`를 지우고 `PostListCardPost`를 쓴다
- [x] `_utils/filterPostsBySearch`, `_components/PostFeedPanel`: `PostListCardPost`와 `PostListCard`로 바꾼다
- [x] `_components/PostFeedPanel/_internal/PostFeedItem`과 번역 키 `PostFeedItem`을 지운다
- [x] `npm run test`, `npm run build` 통과
- [x] 빌드 결과를 띄워 게시글 목록 패널이 이전과 같게 보이고 Hover 배경이 바뀌는지 확인

## 장소 핀과 장소 선택 패널 임시 퍼블리싱 (PC)

Figma `FNC-005_홈_마커게시글요약_팝업 핀_동네정보_PC`(20105:132080)와 메인홈 컴포넌트의 `Pin`(19900:181843)을 따른다. 지도가 아직 없어 지도 영역에 장소 핀을 고정 위치로 임시로 띄우고, 핀을 누르면 선택 핀(동심원)과 왼쪽 장소 선택 패널을 보여 준다. 쿼리와 패널 구성은 FI-FE `PLACE_ID_PARAM`(`?place-id`), `PlaceDetailSheetContent`(동네 정보 / 근처 분실물 탭)를 따른다.

- [x] `_constants/HOME_CONST.ts`: `PLACE_ID_PARAM`, 장소 칩을 바꾸면 `place-id`도 비운다
- [x] `src/mock/data/home.data.ts`: `MOCK_HOME_PLACE_PINS`(장소 id와 지도 영역 안 임시 위치)
- [x] `_components/HomeMapArea/_internal/PlacePin`: 기본 핀(32x43, 원형 사진)과 선택 핀(47x63, 동심원 166px)
- [x] `_components/HomeMapArea`: 장소 칩을 골랐거나 장소를 선택했으면 그 종류의 장소 핀을 띄운다. 핀을 누르면 `?place-id`를 바꾸고, 선택한 핀을 다시 누르면 해제한다
- [x] `_components/PlaceDetailPanel`: 동네 정보 / 근처 분실물 탭, 동네 정보는 같은 종류 장소 목록(`PlaceFilterListItem`), 근처 분실물은 게시글 카드 목록(`PostListCard`)
- [x] `page.tsx`: `?place-id`가 있으면 왼쪽 패널을 장소 선택 패널로 바꾼다
- [x] 네임스페이스 정하기: `PlaceDetailPanel`, `PlacePin`
- [x] 하드코딩 대신 `useTranslations`로 구현
- [x] `src/messages/ko.json`, `en.json`에 키를 동시에 추가
- [x] `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인
- [x] `npm run test`, `npm run build` 통과
- [x] 빌드 결과를 띄워 Figma 값과 비교 (핀 위치·크기, 선택 핀, 탭, 목록)

- [x] 핀을 고른 채 다른 장소 칩을 누르면 장소 선택 패널을 유지하고, 동네 정보와 지도 핀을 그 칩 종류로 바꾼다. 고른 핀은 종류가 달라도 남긴다

### 후속 작업

- [ ] 지도를 옮길 때 임시 핀(`MOCK_HOME_PLACE_PINS`)을 지우고 장소 조회 결과로 지도에 핀을 그린다
- [ ] 핀 그림자와 선택 핀 바깥 동심원 불투명도 확인 (Talk to Figma로 읽을 수 없어 FI-FE 그림자와 캡처 기준 값을 씀)
- [ ] 근처 분실물 탭의 Figma 시안 확인, FI-FE `NearbyPostFilter` 필터 옮기기
