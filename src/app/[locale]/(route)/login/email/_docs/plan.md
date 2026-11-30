# login/email 작업 계획

## 이메일 로그인 화면 퍼블리싱 (PC)

Figma: https://www.figma.com/design/BnMhrCOz7goLFef2jr8Zpf/찾길-v2.0?node-id=18384-161987

FI-FE `origin/develop`의 `login/email`을 기준으로 PC 디자인에 맞춰 화면을 옮긴다. 로그인 API 호출, 아이디 기억하기 쿠키 저장, 오류 토스트는 데이터 레이어와 전역 Toast가 필요해 이번 범위에서 제외한다.

### 공통 코드

- [x] `react-hook-form`을 설치한다.
- [x] `src/components/common/Input/InputText`와 `_internal`(Label, DeleteButton, Caption, Counter, useFormInput)을 FI-FE에서 가져와 PC 디자인(입력칸 높이 48px, 라벨 16px, 아이콘 20px)에 맞춘다. 안내 문구가 없을 때는 하단 영역을 그리지 않아 Figma 높이(80px)와 맞춘다.
- [x] `src/components/common/CheckBox`, `src/components/common/RequiredText`를 FI-FE에서 가져온다.
- [x] Figma의 입력값 삭제 아이콘(`XCircleFilled`)을 스프라이트에 등록한다.

### 라우트

- [x] `login/_components/LogoLink`에 슬로건 표시 여부(`showSlogan`)를 추가한다. 이메일 로그인 디자인에는 슬로건이 없다.
- [x] `_types/LoginFormType`, `_hooks/useEmailLoginConfig`를 FI-FE에서 가져온다.
- [x] `_components/EmailLoginForm`: 로고, 아이디와 비밀번호 입력, 아이디 기억하기, 로그인 버튼(높이 48px, shadow2), 구분선, 비밀번호 찾기와 회원가입 링크
- [x] `page.tsx`: `FormProvider`로 폼을 감싼다.

### 번역

- [x] 네임스페이스 정하기: `EmailLoginPage`, `EmailLoginForm`, `EmailLoginConfig`, `InputText`, `CheckBox`, `DeleteButton` (FI-FE와 같은 이름)
- [x] 하드코딩 대신 `useTranslations`로 구현
- [x] `src/messages/ko.json`, `en.json`에 키를 동시에 추가 (라벨과 안내 문구는 Figma 문구를 쓴다)
- [x] `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인

### 검증

- [x] `npm run test`, `npm run build` 통과
- [x] 빌드 결과를 띄워 `/login/email` 화면을 Figma 값과 비교 (위치, 크기, 색, 글꼴)

### 후속 작업 (별도 PR)

- [ ] 로그인 API 연동(`useLoginForm`): 데이터 레이어 이후 진행하고, 성공 시 `saveLastLoginProvider("email")`을 호출
- [ ] 아이디 기억하기 쿠키 저장과 복원: `cookies-next`를 가져올 때 `useLoginForm`과 함께 추가
- [ ] 이메일 형식 오류와 로그인 실패 안내: 전역 Toast를 가져올 때 추가
- [ ] `test/login-email`: `InputText`, `CheckBox`, `EmailLoginForm` 테스트와 스토리
