# mypage/account 작업 계획

## 계정 설정 첫 화면 퍼블리싱 (PC)

Figma 계정 설정(23534:186458)을 기준으로 한다. 주소와 항목은 FI-FE `mypage/account`를 따른다. FI-FE에 있는 프로필 사진, 닉네임, 이메일은 PC 시안에 없어 그리지 않는다.

- [x] `src/assets/mypage-change-password.svg`, `mypage-delete-account.svg`: Figma 원본 아이콘 등록
- [x] `_constants/ACCOUNT_ROUTE`: 비밀번호 변경, 회원탈퇴 주소
- [x] `_components/AccountMenu`: 두 링크와 로그아웃 버튼
- [x] `layout.tsx`, `page.tsx`: 메타데이터와 제목
- [x] 사이드 패널 이름 변경: 묶음은 설정, 항목은 계정 관리(Figma 코멘트 167번)
- [x] 비밀번호 변경, 회원 탈퇴 첫 단계의 이전으로를 이 화면으로 연결
- [x] 네임스페이스 정하기: `MyPageAccount`
- [x] `src/messages/ko.json`, `en.json`에 키를 동시에 추가
- [x] `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인
- [ ] Figma 시안과 빌드 결과의 위치, 크기, 색 비교

## 후속 작업 (별도 PR)

- [ ] 로그아웃 연결: 확인 모달 시안이 아직 없다
- [ ] 화면 제목 확인: 사이드 메뉴 이름은 계정 관리로 바뀌었지만 시안의 화면 제목은 계정 설정 그대로다
