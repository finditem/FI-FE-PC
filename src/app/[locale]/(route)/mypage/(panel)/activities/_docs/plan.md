# activities 작업 계획

## 내 활동 내역 화면 퍼블리싱 (PC)

Figma `FNC-050_마이페이지_내활동_내활동 내역`(목록 22703:209528, 유형 필터 22703:210276, 필터 적용 22703:211105, 빈 화면 22703:209111)을 기준으로 한다. 활동 종류와 필터 동작은 FI-FE `mypage/activities`를 따른다.

- [x] `src/mock/data/mypageActivity.data.ts`: 시안에 나온 활동 여덟 종류, 이틀 치
- [x] `_constants/ACTIVITY_CONST`: 활동 종류별 아이콘과 배경색, 유형 선택지. 알림 설정 변경 아이콘은 리포의 `Alert`가 시안과 모양이 같아 그대로 쓴다
- [x] `_utils/groupActivitiesByDate`: 최신순 정렬과 날짜 묶음
- [x] `_components/MyPageActivityList`: 검색창, 기간 칩, 날짜별 목록
- [x] `_components/MyPageActivityList/_internal/ActivityTypeFilter`: 유형 칩과 필터 모달
- [x] `_components/MyPageActivityList/_internal/ActivityItem`, `ActivityEmpty`: 활동 한 개, 빈 화면
- [x] `page.tsx`: 제목과 메타데이터
- [x] 네임스페이스 정하기: `MyPageActivitiesPage`, `MyPageActivityList`
- [x] 하드코딩 대신 `useTranslations`, `getTranslations`로 구현
- [x] `src/messages/ko.json`, `en.json`에 키를 동시에 추가
- [x] `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인
- [x] Figma 시안과 빌드 결과의 위치, 크기, 색 비교

## 시안과 다르게 둔 것

- 유형 필터를 적용한 시안에는 날짜 제목이 없지만, 어느 날의 활동인지 알 수 있게 필터를 적용해도 날짜 제목을 남긴다.

## API를 연결할 때 할 일

- [ ] 활동 내역 API와 무한 스크롤로 바꾸고, 검색어·기간·유형을 요청 값으로 보낸다. 알림 설정 변경은 FI-FE 활동 종류에 없어 서버 값을 확인한다.
