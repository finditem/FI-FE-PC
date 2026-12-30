# notice 작업 계획

## 공지사항 목록 퍼블리싱 (PC)

Figma 공지사항 목록(21290:69734), 로딩(21999:75388), 0개(21999:76194), 오류(21999:76531)를 기준으로 한다. 주소의 검색어와 정렬 값, 문구는 FI-FE `notice` 라우트를 따른다. 공지사항 API는 아직 옮기지 않아 mock 데이터로 그린다.

- [x] `_types/Notice`, `src/mock/data/notice.data.ts`: 공지사항 값과 mock 데이터 다섯 건
- [x] `_constants/NOTICE_CONST`: 쿼리 이름과 정렬 값
- [x] `_utils/parseNoticeQuery`, `buildNoticeHref`, `filterNotices`: 주소에서 검색어와 정렬을 읽고, 주소를 만들고, mock 데이터에 적용
- [x] `_components/NoticeSearchForm`, `NoticeSortFilter`: 제목·내용 검색창과 정렬 칩
- [x] `_components/NoticeListItem`, `NoticeListSkeleton`, `NoticeStateMessage`: 목록 한 줄, 로딩 스켈레톤, 0개·오류 안내
- [x] `layout.tsx`: 메타데이터
- [x] `(panel)/layout.tsx`, `page.tsx`, `loading.tsx`, `error.tsx`: 왼쪽 패널과 제목, 검색창을 두고 목록 자리만 상태에 따라 바꾼다
- [x] 네임스페이스 정하기: `NoticeLayout`, `NoticeSearchForm`, `NoticeSortFilter`, `NoticeListItem`, `NoticeStateMessage`
- [x] 하드코딩 대신 `useTranslations`, `getTranslations`로 구현
- [x] `src/messages/ko.json`, `en.json`에 키를 동시에 추가
- [x] `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인
- [x] Figma 시안과 빌드 결과의 위치, 크기, 색 비교
- [ ] 공지사항 목록 API 연결과 아래로 내리면 이어서 불러오기

## 참고할 점

- 시안에 탭과 페이지 번호가 없어 만들지 않았다. FI-FE도 페이지 번호 없이 이어서 불러온다.
- 시안의 0개와 오류 화면은 제목 아래 간격이 24px이고 목록과 로딩은 32px이다. 상태가 바뀔 때 검색창이 움직이지 않도록 32px로 통일했다.
- 오류 화면의 고객센터 문의가 가는 `/inquiry-write`는 아직 PC 화면이 없어 404가 나온다.
