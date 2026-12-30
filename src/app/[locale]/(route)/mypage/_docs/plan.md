# mypage 작업 계획

## 레이아웃과 왼쪽 사이드 패널 퍼블리싱 (PC)

Figma `FNC-048_마이페이지_홈_PC`(21285:157729)와 사이드 패널 컴포넌트(22106:93255, 상태별 변형 21801:205231)를 기준으로 한다. 메뉴 구성, 주소, 문구는 FI-FE `mypage` 라우트(`MYPAGE_MENU_LIST`, `MyPageMenu`)를 따른다. 내 정보 API는 아직 옮기지 않아 mock 데이터로 그린다.

- [x] `mypage-keyword-notification.svg`: 키워드 알림 설정 아이콘. 리포에 없어 Figma 원본을 내려받아 `MypageKeywordNotification`으로 등록한다
- [x] `_constants/MYPAGE_ROUTE_CONFIG`: 펼침 메뉴 다섯 묶음과 바로가기 세 칸의 문구 키, 아이콘, 주소
- [x] `_types/MyPageUser`, `src/mock/data/mypage.data.ts`: 닉네임, 이메일, 프로필 사진, 찾길 온도
- [x] `_components/MyPageSidePanel`: 프로필 카드, 바로가기 세 칸, 찾길 온도 카드, 펼침 메뉴
- [x] `layout.tsx`: 메타데이터
- [x] `(panel)/layout.tsx`, `(panel)/page.tsx`: 패널과 콘텐츠 두 칸 배치, 첫 화면 제목(프로필 설정)
- [x] 헤더 마이페이지 버튼을 `/mypage`로 연결
- [x] 네임스페이스 정하기: `MyPageLayout`, `MyPageProfilePage`, `MyPageProfile`, `MyPageTemperatureCard`, `MyPageMenu`
- [x] 하드코딩 대신 `useTranslations`, `getTranslations`로 구현
- [x] `src/messages/ko.json`, `en.json`에 키를 동시에 추가
- [x] `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인
- [x] `npm run test`, `npm run build` 통과
- [x] Figma 시안과 빌드 결과의 위치, 크기, 색 비교

## 다음 화면을 만들 때 참고할 점

- 시안에서 패널이 없는 화면은 회원 탈퇴 완료뿐이다. 나머지 마이페이지 화면은 모두 `(panel)` 아래에 둔다.
- 자주 묻는 질문(`/support`), 공지사항 목록(`/notice`), 비밀번호 변경(`/change-password`)은 주소가 `mypage` 밖이지만 시안에 패널이 있다. 그래서 패널과 두 칸 배치를 `src/components/domain`의 `MyPageSidePanel`, `MyPagePanelLayout`으로 옮겼다.
- `MyPagePanelLayout`이 콘텐츠 여백과 최대 너비 840px을 잡아 준다. 화면은 `<h1 className="text-h1-bold text-layout-header-default">` 제목부터 그린다.
- 메뉴에 있지만 아직 화면이 없는 주소는 누르면 404가 나온다. 각 화면을 만드는 PR에서 채운다.
- PC 시안이 없는 화면: 계정 설정 첫 화면, 로그아웃 확인 모달, 약관과 정책 네 화면, 보낸 후기 목록. 시안이 나오기 전에는 만들지 않는다.
