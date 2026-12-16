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

## 메인홈 지도 연결 (FI-FE 기반)

Figma(🎨 Desktop > 메인홈 > 메인홈 탐색): 기본 `19234:13352`, 분실물 3개 이하 `20845:169559`, 로딩중 `19499:116564`, 빈 화면 `19499:117533`, 1920 와이드 `20836:55215`, 영역 재조회 `20845:175751`(다시보기 버튼), `20845:176671`(불러오는 중)

FI-FE `origin/develop`의 `MainNaverMap`, `BaseNaverMap`, `useMainNaverMapStore`, `mapController` API를 기준으로 `HomeMapArea` 자리에 네이버 지도를 붙인다. PC 리포에는 아직 `src/api`, `src/store`, `src/providers`, react-query, zustand가 없으므로 지도 표시와 데이터 연동을 나눠 PR을 쌓는다. CSP(`oapi.map.naver.com`, `*.pstatic.net`)와 `.env.local`의 `NEXT_PUBLIC_NAVER_MAP_KEY_ID`, `NAVER_MAP_KEY`는 이미 준비되어 있다.

모바일 전용 요소(바텀시트, `mapOffsetUtils`의 시트 높이 보정, `PermissionBottomSheet`, Capacitor 위치 처리)는 가져오지 않는다.

### 시안에서 확인한 PC 지도 구성

- 지도는 헤더 아래 오른쪽 전체(1440 기준 806x820, 1920 기준 1286x1000)를 채우고, 왼쪽 패널만 스크롤된다.
- 왼쪽 위(24, 32)에 칩 5개(분실물, 발견물, 팝업, 카페, 맛집, 높이 40)가 한 줄로 있다. FI-FE는 분실물·발견물 필터가 바텀시트에, 장소 칩이 지도에 따로 있으나 PC는 지도 위에 모두 모인다.
- 오른쪽 아래(지도 오른쪽 끝에서 24)에 내 위치 버튼(48x48)과 그 아래 확대·축소 버튼 묶음(48x96)이 8px 간격으로 세로로 있다. 확대·축소 버튼은 FI-FE에 없다.
- 내 위치 마커(`Map_Pin_my`, 63x63, 방향 표시 포함)와 분실물·발견물 핀(32x43, 30x40)이 있다.
- 지도를 옮기면 칩 아래 가운데에 "이 지역에서 다시보기" 버튼(Brand Solid, 168x40)이 뜨고, 누르면 "게시글 불러오는 중" 상태(Neutral Outlined, 로딩 아이콘)로 바뀐다. FI-FE는 중심이 바뀌면 바로 다시 조회하므로 PC에서 새로 만드는 동작이다. 왼쪽 패널의 동네 분실물도 이 버튼 기준으로 다시 조회하는지 확인이 필요하다.
- 지도 로딩 중에는 지도 영역 가운데에 로딩 아이콘과 "페이지 로딩 중..." 문구가 보이고, 왼쪽 패널 카드는 스켈레톤이 된다.
- 빈 화면은 왼쪽 패널에 "아직 발견된 분실물이 없어요." 안내만 바뀌고 지도는 그대로다.
- 칩 선택 후 왼쪽 패널이 바뀌는 화면(분실물·발견물 칩, 장소 칩, 마커 게시글 요약)은 "마커게시글요약" 섹션 범위라 이번 계획에서는 칩 UI와 선택 상태까지만 다룬다.

### 1. 지도 기반과 지도 표시 (`feature/home-map`)

- [ ] `react-naver-maps`, `@types/navermaps`, `zustand`, `es-toolkit`을 FI-FE와 같은 버전으로 설치한다.
- [ ] `.claude/skills/naver-map`, `docs/naver-map/`, `CLAUDE.md`의 지도 작업 섹션을 함께 가져온다. (migration-plan의 "기능 이전 시 함께 가져올 항목")
- [ ] `.env.example`에 `NEXT_PUBLIC_NAVER_MAP_KEY_ID`, `NAVER_MAP_KEY`를 추가한다.
- [ ] `public/map/`의 마커, 내 위치 SVG를 가져오고 PC 시안의 핀·내 위치 마커와 크기를 비교한다.
- [ ] `src/constants`에 `DEFAULT_LAT_LNG`, `DEFAULT_ADDRESS`, `DEFAULT_MAP_ZOOM`을 가져온다.
- [ ] `src/components/domain/BaseNaverMap`(`MapLoadingState`, `MapErrorState`, `MAP_MARKER_ICON` 포함)을 가져온다. 마커 props 타입(`GetMarkerData`, `PlaceMarker`)은 API 레이어가 없으므로 이 단계에서는 컴포넌트 쪽 타입으로 두고 3단계에서 `mapController` 타입으로 옮긴다. `ErrorBoundary` 의존 여부도 확인한다.
- [ ] `MapLoadingState`를 PC 시안(로딩 아이콘 30px, "페이지 로딩 중...")에 맞춘다.
- [ ] `src/store/useMainNaverMapStore`(`getAddressFromLatLng` 포함)를 가져온다.
- [ ] `_hooks/useMainNaverMap`: 위치 권한 상태에 따라 지도 중심을 맞추는 훅을 가져온다. 의존하는 `utils/mainGeoSession`도 함께 가져온다.
- [ ] `_components/HomeMapArea`를 자리 표시에서 `BaseNaverMap`을 감싸는 지도 컴포넌트로 바꾸고, 왼쪽 패널 스크롤과 관계없이 화면 높이를 채우는지 1440, 1920 폭에서 확인한다.
- [ ] 로케일에 맞춰 지도 라벨 언어(`ko`, `en`)가 바뀌는지 확인한다.

### 2. 지도 위 컨트롤 (`feature/home-map-control`)

- [ ] `_hooks/useWatchUserLocation`: 사용자 위치와 방향을 받아 내 위치 마커를 그린다.
- [ ] `_components/MyLocationButton`, `_hooks/useMyLocationButton`: 바텀시트 높이 보정을 빼고 48x48 PC 버튼으로 바꾼다. 권한 거부 안내 UI는 시안에 없으므로 디자이너에게 확인한다.
- [ ] `_components/MapZoomControl`: 확대·축소 버튼 묶음을 새로 만들고 `useMainNaverMapStore`의 `mapZoom`을 올리고 내린다.
- [ ] `_components/HomeMapFilterChips`: 분실물, 발견물, 팝업, 카페, 맛집 칩 UI와 선택 상태를 만든다. 쿼리 파라미터는 FI-FE의 `POST_TYPE`, `?place=` 규칙을 따른다. 아이콘은 스프라이트에 추가한다.

### 3. 데이터와 상태 레이어 (`chore/data-layer`)

- [ ] `docs/migration-plan.md`의 "데이터와 상태 레이어" 단계를 진행한다. (axios, react-query, `src/api/_base`, `src/providers`, rewrites)

### 4. 게시글 핀과 영역 재조회 (`feature/home-map-marker`)

- [ ] `src/api/fetch/mapController`의 `useGetMarker`, `isMapZoomFetchDisabled`와 타입을 가져온다.
- [ ] `src/utils/getServerMapLevel`을 가져온다. 서버로 보내는 레벨은 직접 계산하지 않는다.
- [ ] `HomeMapArea`에 분실물·발견물 핀을 그리고, 줌이 너무 작으면 조회하지 않는다.
- [ ] 조회 기준 좌표를 지도 중심과 분리한다. 지도를 옮기면 "이 지역에서 다시보기" 버튼을 띄우고, 누를 때 조회 기준을 현재 중심으로 바꾼 뒤 조회 중에는 "게시글 불러오는 중" 버튼을 보인다.
- [ ] 왼쪽 패널 동네 분실물이 같은 조회 기준을 쓰는지 확인하고, 쓴다면 로딩 스켈레톤과 빈 화면 안내를 함께 연결한다.
- [ ] MSW 핸들러와 mock 데이터를 `AGENTS.md` 규칙에 맞춰 추가한다.
- [ ] 핀 클릭과 칩 선택 후 왼쪽 패널 전환은 "마커게시글요약" 섹션 작업으로 넘긴다.

### 번역

- [ ] 네임스페이스 정하기: 기존 `HomeMapArea`를 유지하고, `BaseNaverMap`(로딩·오류 문구), `MyLocationButton`, `MapZoomControl`, `HomeMapFilterChips`를 추가한다.
- [ ] 하드코딩 대신 `useTranslations`로 구현
- [ ] `src/messages/ko.json`, `en.json`에 키를 동시에 추가 (FI-FE 메시지에 있는 키는 가져온다)
- [ ] `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인

### 검증

- [ ] 단계마다 `npm run test`, `npm run build` 통과
- [ ] 빌드 결과를 띄워 지도 위 칩, 버튼 위치와 크기를 Figma 값과 비교
- [ ] 위치 권한 허용, 거부, 미결정 상태에서 지도 중심이 기대대로 잡히는지 확인
- [ ] `test/home-map`: `mapOffsetUtils`를 제외한 FI-FE 테스트와 스토리를 PC에 맞게 고쳐 별도 PR로 올린다.

## 마커 게시글 요약 로딩 중 퍼블리싱 (PC)

Figma `FNC-005_홈_마커게시글요약_로딩중_PC`(20105:35505)를 기준으로 한다. 지도 마커를 누르면 왼쪽 패널이 마커 게시글 요약으로 바뀌는데, 지도와 API가 아직 없으므로 FI-FE와 같은 `?marker-id=` 쿼리가 있을 때 로딩 상태를 보여 준다. 공통 `Filter`(PR #41)를 쓰므로 `design/filter-chip` 위에서 작업한다.

- [x] `_constants/HOME_CONST.ts`: FI-FE와 같은 `MARKER_ID`(`marker-id`) 쿼리 키
- [x] `_components/MarkerPostSummary`: 고정 상단(제목, 부제, 모두보기·카테고리 Small 필터)과 아래로 스크롤되는 게시글 영역
- [x] `_components/MarkerPostSummary/_internal/MarkerPostSummarySkeleton`: 썸네일 137px와 글줄 5개 스켈레톤 카드 4개
- [x] `page.tsx`: `?marker-id=`가 있으면 왼쪽 패널을 마커 게시글 요약 로딩 화면으로 바꾼다
- [x] 네임스페이스 정하기: `MarkerPostSummary`
- [x] 하드코딩 대신 `getTranslations`/`useTranslations`로 구현
- [x] `src/messages/ko.json`, `en.json`에 키를 동시에 추가
- [x] `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인
- [x] 빌드 결과를 띄워 Figma 값과 비교 (위치, 크기, 색)

### 후속 작업

- [ ] 마커 게시글 요약 API 연동, 게시글 카드, 빈 화면
- [ ] 모두보기·카테고리 필터 동작(카테고리 드롭다운)
