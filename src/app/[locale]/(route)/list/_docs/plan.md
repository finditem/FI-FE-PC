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
- [ ] 헤더 위치 검색창 모양 확인(게시글 목록 시안은 둥근 칸과 오른쪽 초록 검색 버튼, 현재 공통 헤더는 메인홈 시안 기준)
- [ ] 로딩·실패·게시글 0개 상태
- [ ] 경찰청 게시글 상세 화면
- [ ] `test/list` 브랜치에 테스트와 스토리 추가
