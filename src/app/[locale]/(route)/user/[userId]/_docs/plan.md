# user/[userId] 작업 계획

## 다른 사용자 프로필 화면 퍼블리싱 (PC)

Figma `FNC-062_공통_사용자프로필`(21613:67530, 21819:75339, 21819:76581, 21819:76679, 21819:76912, 21819:77176, 21819:77314, 21819:77525, 21819:77742, 21819:77853)을 기준으로 한다. 주소와 탭 쿼리는 FI-FE `user/[userId]`를 따르고, 시안에 보이는 문구는 시안을 따른다. 사이드 패널은 없다. 사용자 프로필 API는 아직 옮기지 않아 mock 데이터로 그린다.

- [x] `PostListCard`에 둥근 테두리 카드 모양(`variant="outlined"`) 추가
- [x] `_constants/USER_PROFILE_TABS`, `_types/UserProfile`, `src/mock/data/user.data.ts`
- [x] `_components/UserProfileHeader`: 프로필 사진, 닉네임, 신고하기 메뉴와 `ReportModal`
- [x] `_components/UserProfileContent`: 탭 네 개와 탭별 카드 목록
- [x] `UserCommentCard`, `UserProfileState`: 댓글 카드, 탭별 빈 화면과 로딩 중
- [x] 네임스페이스 정하기: `UserProfilePage`
- [x] 하드코딩 대신 `useTranslations`, `getTranslations`로 구현
- [x] `src/messages/ko.json`, `en.json`에 키를 동시에 추가
- [x] `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인
- [x] `npm run test`, 빌드 통과
- [x] Figma 시안과 빌드 결과의 위치, 크기, 색 비교

## API를 옮길 때 할 일

- [ ] 사용자 프로필 API 연동 후 `mock` 쿼리(`loading`, `empty`) 제거, 없는 회원은 404로 응답
- [ ] 제목과 설명 메타데이터를 실제 닉네임으로 만들기
