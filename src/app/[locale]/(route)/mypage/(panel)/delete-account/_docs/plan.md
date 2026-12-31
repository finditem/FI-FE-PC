# mypage/delete-account 작업 계획

## 회원 탈퇴 화면 퍼블리싱 (PC)

Figma `FNC-052_마이페이지_회원탈퇴_PC`(사유 21290:68181, 기타 선택 21885:206140, 기타 입력 21885:206399, 비밀번호 21885:206680, 불일치 21885:206985, 확인 21896:207218, 완료 21896:207450)와 카카오 회원 시안(21999:74668, 21999:74751, 21999:74835, 21999:74919, 21999:74972)을 기준으로 한다. 단계 흐름은 FI-FE `delete-account`를 따른다.

- [x] `_constants/DELETE_REASON_LIST`, `_types/DeleteAccountFormType`: 탈퇴 사유와 입력값
- [x] `_components/DeleteAccountContainer`: 단계 전환, 확인 모달, 완료 화면 이동
- [x] `_internal/DeleteAccountReason`: 사유 선택(최대 3개)과 기타 입력
- [x] `_internal/DeleteAccountPassword`: 비밀번호 확인과 불일치 토스트
- [x] `mypage/delete-account/complete`: 완료 화면. 헤더와 패널이 없어 `(panel)` 밖에 두고 `HEADER_HIDDEN_PATHS`에 추가한다
- [x] 공통 `ConfirmModal`: 제목만 있는 모달과 빨간 확인 버튼(`variant="danger"`)
- [x] 공통 `InputText`: 라벨이 없으면 빈 간격을 두지 않는다. `InputField`: 오류를 `aria-invalid`, `aria-describedby`로 알린다
- [x] 네임스페이스 정하기: `MyPageDeleteAccount`, `MyPageDeleteAccountComplete`
- [x] `src/messages/ko.json`, `en.json`에 키를 동시에 추가
- [x] `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인
- [x] Figma 시안과 빌드 결과의 위치, 크기, 색 비교

## 후속 작업 (별도 PR)

- [ ] 비밀번호 확인, 회원 탈퇴 API 연결과 탈퇴 실패 안내(시안 없음)
- [ ] 보호 라우트 접근 제어를 옮길 때 완료 화면은 로그인 없이 열리게 예외로 둔다
- [x] 이 화면으로 들어오는 길: 계정 설정 첫 화면(`/mypage/account`)에서 연결하고, 사유 단계에도 이전으로 링크를 둔다
