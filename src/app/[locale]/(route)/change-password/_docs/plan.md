# change-password 작업 계획

## 비밀번호 변경 화면 퍼블리싱 (PC)

Figma `FNC-015_로그인_마이페이지_비밀번호변경_PC`(기본 21290:66484, 불일치 21885:160693, 규칙 오류 21290:67447, 기존과 동일 21290:67798, 확인 불일치 21885:164397, 입력 완료 21885:164875, 성공 21885:165250, 실패 21885:204710)를 기준으로 한다. 주소는 FI-FE와 같은 `/change-password`이다.

- [x] `layout.tsx`, `page.tsx`: 메타데이터, 사이드 패널 배치(`MyPagePanelLayout`), 제목
- [x] `_components/ChangePasswordForm`: 현재 비밀번호 확인, 새 비밀번호와 확인, 변경 완료 버튼, 성공과 실패 토스트
- [x] `_internal/FindPasswordToast`: 현재 비밀번호가 틀렸을 때 비밀번호 찾기 안내
- [x] `src/constants/PASSWORD_PATTERN`: 회원가입에 있던 비밀번호 규칙을 옮겨 함께 쓴다
- [x] 공통 `InputText`: 안내 문구를 `aria-describedby`로 연결하고 오류일 때 `aria-invalid`를 붙인다
- [x] 사이드 패널: 이 화면에서 계정 설정 묶음이 펼쳐지게 한다(`relatedPaths`)
- [x] `src/mock/data/mypageAccount.data.ts`: 불일치와 변경 실패를 보는 값
- [x] 네임스페이스 정하기: `MyPageChangePassword`
- [x] `src/messages/ko.json`, `en.json`에 키를 동시에 추가
- [x] `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인
- [x] Figma 시안과 빌드 결과의 위치, 크기, 색 비교

## 후속 작업 (별도 PR)

- [ ] 비밀번호 확인과 변경 API 연결
- [ ] 비밀번호 찾기 화면(`/find-pw`): 아직 PC에 없어 링크를 누르면 404가 나온다
- [x] 이 화면으로 들어오는 길: 계정 설정 첫 화면(`/mypage/account`)에서 연결하고, 제목 위에 이전으로 링크를 둔다
