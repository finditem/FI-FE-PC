# login 작업 계획

## 소셜 로그인 첫 화면 (PC)

Figma: https://www.figma.com/design/BnMhrCOz7goLFef2jr8Zpf/찾길-v2.0?node-id=18365-152638

FI-FE `origin/develop`의 `login/page.tsx`를 기준으로 PC 디자인에 맞춰 옮긴다. OAuth 콜백(`/auth/kakao/callback`, `/auth/apple/callback`)과 이메일 로그인(`/login/email`)은 데이터 레이어가 필요해 이번 범위에서 제외한다.

### 공통 코드

- [x] `clsx`를 설치하고 `src/utils/cn`, `src/utils/oauthState`를 FI-FE에서 가져온다.
- [x] `src/hooks/usePopoverOutsideClose`, `src/hooks/usePopoverPosition`을 FI-FE에서 가져온다.
- [x] `src/components/common/Buttons/Button`을 FI-FE에서 가져오고 `src/components` index를 만든다.
- [x] 디자인의 아래 화살표(`ChevronDown`)를 스프라이트에, 최근 로그인 말풍선(`RecentLoginBubble`)을 `iconImports`에 등록한다. 말풍선은 `filter`와 `mask`를 써서 스프라이트에서 제외한다.
- [x] 최근 로그인 방식을 읽고 저장하는 `src/utils/lastLoginProvider`를 추가한다. 저장은 OAuth 콜백과 이메일 로그인이 성공했을 때 호출한다.
- [x] `.env.example`에 카카오, 애플 로그인 환경 변수를 추가한다.

### 라우트

- [x] `layout.tsx`: 메타데이터(제목, 설명, noindex)와 `Suspense`
- [x] `_components/LogoLink`: 앱 로고 50px, 워드마크 75x34, 슬로건
- [x] `_components/LanguageDropdown`: PC 트리거 디자인(높이 48px, 아래 화살표 20px)
- [x] `_components/RecentLoginBadge`와 `_hooks/useLastLoginProvider`: 마지막으로 로그인한 방식(카카오, 애플)의 버튼 위에 말풍선 표시
- [x] `page.tsx`: 카카오, 애플 버튼(높이 50px), 구분선, 이메일 로그인과 회원가입 링크, 언어 선택

### 번역

- [x] 네임스페이스 정하기: `Login`, `LoginLayout`, `LogoLink`, `LanguageSwitcher` (FI-FE와 같은 이름)
- [x] 하드코딩 대신 `useTranslations`, `getTranslations`로 구현
- [x] `src/messages/ko.json`, `en.json`에 키를 동시에 추가 (슬로건은 Figma 문구 "위치 기반 매칭 분실물 서비스"를 쓴다)
- [x] `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인

### 검증

- [x] `npm run test`, `npm run build` 통과
- [x] 빌드 결과를 띄워 `/login`, `/en/login` 화면을 Figma 스크린샷과 비교

### 후속 작업 (별도 PR)

- [ ] `test/login`: `LogoLink`, `LanguageDropdown`, `RecentLoginBadge`, `Button` 테스트와 스토리
- [ ] 세션 만료 안내 토스트(`useSessionNotification`): 전역 Toast를 가져올 때 추가
- [ ] 버튼 클릭 분석 이벤트(`trackClickKakaoLogin` 등): 모니터링 단계에서 추가
- [ ] 이메일 로그인의 최근 로그인 말풍선: 디자인에 위치가 없고 링크 위에 띄우면 구분선 문구를 가려, 디자인을 받은 뒤 추가
- [ ] OAuth 콜백과 이메일 로그인: 데이터 레이어 이후 진행하고, 성공 시 `saveLastLoginProvider`를 호출
