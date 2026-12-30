# blocked-users 작업 계획

## 내가 차단한 계정 화면 퍼블리싱 (PC)

Figma `FNC-050_마이페이지_내활동_내가 차단한 계정`(목록 22703:211847, 빈 화면 22703:211467)을 기준으로 한다.

- [x] `src/mock/data/mypageActivity.data.ts`: 차단한 사용자
- [x] `_components/BlockedUserList`: 프로필, 닉네임, 차단 해제와 차단하기 버튼, 빈 화면
- [x] `page.tsx`: 제목과 메타데이터
- [x] 네임스페이스 정하기: `MyPageBlockedUsersPage`, `MyPageBlockedUserList`
- [x] 하드코딩 대신 `useTranslations`, `getTranslations`로 구현
- [x] `src/messages/ko.json`, `en.json`에 키를 동시에 추가
- [x] `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인
- [x] Figma 시안과 빌드 결과의 위치, 크기, 색 비교

## API를 연결할 때 할 일

- [ ] 차단 목록 조회, 차단, 차단 해제 API를 연결한다. FI-FE는 차단을 풀면 목록에서 사라지고, PC 시안은 버튼만 차단하기로 바뀐다.
