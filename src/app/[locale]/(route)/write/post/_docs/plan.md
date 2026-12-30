# write/post 작업 계획

## 글쓰기 폼 퍼블리싱 (Figma `FNC-022_게시글_작성_PC`)

- [x] `?type=lost|find`로 분실·발견 글쓰기 제목을 고르고, 그 밖의 값이면 404를 보여 주는 `page.tsx` 추가
- [x] 게시글 목록 글쓰기 메뉴의 발견 글쓰기 주소를 FI-FE와 같은 `type=find`로 맞추기
- [x] 폼 값 타입(`PostWriteFormValues`)과 `react-hook-form` 폼(`WriteForm`) 추가
- [x] 라벨과 필수 별표를 그리는 `WriteField` 추가
- [x] 이미지 첨부 버튼(0/5)과 안내 문구 퍼블리싱
- [x] 카테고리 선택칸 퍼블리싱 (펼침 목록은 후속 작업)
- [x] 제목 입력칸과 지우기 버튼 퍼블리싱
- [x] 내용 입력칸과 안내 문구 퍼블리싱
- [x] 날짜 선택칸 퍼블리싱 (오늘 날짜 안내, 달력은 후속 작업)
- [x] 위치 등록칸 퍼블리싱 (위치 등록 창은 후속 작업)
- [x] 작성 완료 버튼 상태(기본, 호버, 누름, 비활성) 퍼블리싱
- [x] 번역: 네임스페이스 `PostWritePage`, `WriteForm`으로 정하기
- [x] 번역: 하드코딩 없이 `t()`/`getTranslations`로 구현
- [x] 번역: `ko.json`, `en.json`에 키 동시 추가
- [x] 번역: `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인

## 카테고리 펼침 목록 (Figma `State=Pressed`)

- [x] 항목 순서와 아이콘을 `WRITE_CATEGORY_OPTIONS`로 분리
- [x] 선택칸을 누르면 아래에 목록을 열고, 고르면 `category`에 넣은 뒤 닫기
- [x] 목록 밖 클릭과 Esc로 닫기
- [x] 번역: `WriteForm.categoryPanelTitle`을 ko, en에 추가

## 날짜 선택 달력 (FI-FE `DatePickerModal` 구조, 크기와 색은 PC Figma `popup_cal(desktop)` Variant2)

- [x] 그 달이 걸친 주만 돌려주는 `buildCalendarWeeks` 유틸 추가
- [x] `CalendarGrid`: Figma대로 날짜·요일 16px, 줄 간격 6px, 칸 간격 8px
- [x] `MonthWheel`: 공통 `DateWheel`로 연·월 휠 옮기기 (`DateWheel`은 `design/common-date-wheel` 브랜치)
- [x] `DatePickerModal`: Figma대로 390px 카드, 제목 20px, 초록·회색 화살표, 아래 취소·선택완료 버튼, 제목을 누르면 휠로 전환
- [x] 날짜 선택칸을 누르면 모달을 열고, 선택완료로 고른 날짜를 `date`에 넣기
- [x] 번역: FI-FE와 같은 `DatePickerModal` 네임스페이스를 ko, en에 추가

## Figma 상태 변형 점검 (글쓰기, 상세페이지 컴포넌트)

- [x] Hover 변형은 Default와 픽셀이 같아 호버 스타일 없음 확인 (카테고리, 제목, 날짜, 위치)
- [x] 제목 지우기 버튼을 입력 중(포커스)에만 보이기 (`Focused (Typing)`에 있고 `Pressed`에 없음)
- [x] 제목·내용 입력 커서 색을 Figma `입력 커서`(#5d5d5d)로 맞추기
- [x] 달력 취소 버튼 호버(142:2175) 글자색 반영

## 이미지 첨부 (Figma `FNC-024_게시글_이미지첨부_성공_PC`, `FNC-024_게시글_이미지첨부_실패_PC`)

- [x] 폼 값에 `images`(첨부 파일 목록)를 더하고, 첨부 형식과 용량 상수를 `WRITE_CONST`에 추가
- [x] 첨부 버튼으로 jpg, jpeg, png 파일을 고르고, 첨부 장수를 `(n/5)`로 보여 주기
- [x] 5장을 넘으면 경고 토스트, 형식이나 10MB 제한에 맞지 않으면 실패 토스트, 첨부하면 성공 토스트 띄우기
- [x] 157px 썸네일 목록, 첫 장에 대표 뱃지, 썸네일마다 삭제 버튼. 넘치면 가로 드래그 스크롤
- [x] 썸네일을 끌어서 순서를 바꾸고 첫 자리 이미지를 대표 이미지로 삼기(FI-FE `ImagePreviewList`처럼 dnd-kit 사용, 키보드 정렬과 스크린리더 안내 포함)
- [x] 번역: `WriteForm` 네임스페이스에 이미지 첨부 키를 ko, en 동시 추가
- [x] 번역: `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인

## 위치 등록 창 (Figma `글쓰기_위치등록창`, `글쓰기_위치등록창_검색 결과`)

- [x] 검색 결과 mock(`MOCK_WRITE_LOCATION_RESULTS`)을 `src/mock/data/write.data.ts`에 추가
- [x] `LocationSearchPanel`: 제목과 닫기 버튼, 검색칸, 안내 문구(검색 전), 결과 없음 문구, 결과 목록(동/도로명 초록 강조, 호버 배경)
- [x] 위치 등록칸을 누르면 아래에 창을 열고, 결과를 고르면 `address`에 넣은 뒤 닫기
- [x] 닫기 버튼, 창 밖 클릭, Esc로 닫기. 검색칸에서 Enter를 눌러도 글쓰기 폼이 제출되지 않게 막기
- [x] 번역: `WriteForm` 네임스페이스에 위치 등록 창 키를 ko, en 동시 추가
- [x] 번역: `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인

## 작성 완료 확인 모달과 버튼 테두리 (Figma `FNC-024_게시글_이미지첨부_확인모달_PC`)

- [x] 이미지 없이 작성 완료를 누르면 공통 `ConfirmModal`로 확인 모달 띄우기. "이미지 없이 등록"을 눌러야 등록하고, 아니요·배경 클릭·Esc는 모달만 닫기
- [x] 작성 완료 버튼의 색, 흰 그라데이션 테두리, shadow2 그림자를 공통 Button 스타일 상수(`BASE_STYLES`, `VARIANT_STYLES.solid.normal`)로 가져오기. 높이 56px와 18px 글자만 따로 적기
- [x] 번역: `WriteForm` 네임스페이스에 확인 모달 키를 ko, en 동시 추가
- [x] 번역: `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인

## 위치 등록 창과 작성 완료 버튼 간격 (Figma `FNC-022_게시글_작성_위치_PC`)

- [x] 위치 등록 창을 떠 있는 창(`absolute`) 대신 등록칸 아래 자리를 차지하게 바꿔, 창이 열려도 창과 작성 완료 버튼 사이 80px 간격 유지
- [x] 등록칸과 위치 등록 창 사이를 10px에서 4px로, 작성 완료 버튼 높이를 56px에서 54px로 이 프레임에 맞추기

## 작성 완료 버튼 높이 (Figma `Brand -Solid (PC)` 컴포넌트)

- [x] 작성 완료 버튼 높이를 54px에서 56px로 되돌리기. 컴포넌트 메모(48 → 56 높이 변경)와 프레임 대부분이 56px이고, 54px는 일부 프레임에 남은 예전 값이다

## 매뉴얼 안내 모달 (Figma `FNC-022_게시글_작성_메뉴얼_PC`)

- [x] 공통 `ManualModal`: 책 아이콘, 안내 문구, 매뉴얼 보러가기 링크(`/manual`), 다음에 볼게요 버튼
- [x] 작성 완료(이미지 없이 등록 포함) 뒤 매뉴얼 안내 모달 띄우기. 게시글 작성 API가 들어오면 FI-FE처럼 상세 페이지로 옮겨 띄운다
- [x] 번역: `ManualModal` 네임스페이스를 ko, en 동시 추가
- [x] 번역: `npm run lint:i18n-literal`, `npm run check:i18n-keys` 통과 확인

## 후속 작업

- [ ] 위치 검색 API(VWorld) 연동
- [ ] 게시글 작성 API 연동
- [ ] 매뉴얼 페이지(`/manual`) 옮기기. 그전까지 매뉴얼 보러가기 링크는 없는 주소로 간다
