# sign-up 작업 계획

## 회원가입 화면 퍼블리싱 (PC)

Figma(🎨 Desktop > 회원가입 섹션):

- 정보 입력: https://www.figma.com/design/BnMhrCOz7goLFef2jr8Zpf/찾길-v2.0?node-id=18469-41603
- 약관 동의: https://www.figma.com/design/BnMhrCOz7goLFef2jr8Zpf/찾길-v2.0?node-id=18469-158897
- 약관 전문 모달: https://www.figma.com/design/BnMhrCOz7goLFef2jr8Zpf/찾길-v2.0?node-id=20384-39490

FI-FE `origin/develop`의 `sign-up`을 기준으로 PC 디자인에 맞춰 화면을 옮긴다. 인증번호 발송·확인, 닉네임 중복 확인, 회원가입 API와 토스트는 데이터 레이어와 전역 Toast가 필요해 이번 범위에서 제외한다. 약관 항목은 회원가입 시안(2개)보다 최신인 카카오 약관 동의 PC 시안과 FI-FE를 따라 5개로 둔다.

### 공통 코드

- [x] 아이콘 `ArrowLeft`(18px), `ChevronRight`, `X01`을 스프라이트에 등록한다.
- [x] `InputText`: 라벨 글꼴을 바꿀 수 있게(`labelStyle`) 하고, 결합 버튼을 Figma 높이(48px)로, 안내 문구 줄에 좌우 여백(4px)을 넣고, 타이머를 `05:00` 형식으로 표시한다.

### 라우트

- [x] `layout.tsx`, `page.tsx`, `_types/FormType`을 FI-FE에서 가져온다.
- [x] `_hooks`: `useSignUpFlow`, `useRoutingGard`, `useSignUpInputConfig`를 가져오고, `useSignUpBtnClick`은 API 없이 버튼 상태만 남긴다.
- [x] `_components/SignUpItem`, `_components/SignUpField`: 제목, 입력칸 5개(높이 100px, 간격 20px), 다음 버튼
- [x] `_components/TermsAgreement`: 이전으로, 제목, 안내 문구, 전체 동의, 약관 5개, 가입 완료 버튼
- [x] `_components/TermsModal`과 `src/constants/TERM_CONTENTS`: 약관 전문 모달(제목, 닫기, 스크롤 본문, 동의 버튼)
- [x] `_components/SignUpContainer`: 단계(`step`)와 약관 상세(`term`) 쿼리로 화면을 전환한다.

### 번역

- [x] 네임스페이스 정하기: `SignUpLayout`, `SignUpField`, `SignUpItem`, `SignUpInputConfig`, `RoutingGard`, `TermsAgreement`, `TermsConfig`, `TermsModal` (FI-FE와 같은 이름, 모달만 새로 추가)
- [x] 하드코딩 대신 `useTranslations`로 구현
- [x] `src/messages/ko.json`, `en.json`에 키를 동시에 추가 (라벨과 안내 문구는 Figma 문구를 쓴다)
- [x] `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인

### 검증

- [x] `npm run test`, `npm run build` 통과
- [x] 빌드 결과를 띄워 1, 2단계와 약관 모달을 Figma 값과 비교 (위치, 크기, 색, 글꼴)

### 후속 작업 (별도 PR)

- [ ] 인증번호 발송·확인, 닉네임 중복 확인 API 연동과 버튼 상태 전환(`useSignUpBtnClick`)
- [ ] 회원가입 API 연동(`useSignUpSubmit`)과 완료 후 이동, 오류 안내 토스트
- [ ] `test/sign-up`: `SignUpField`, `SignUpItem`, `TermsAgreement`, `TermsModal` 테스트와 스토리
