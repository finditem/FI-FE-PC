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
