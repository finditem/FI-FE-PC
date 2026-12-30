/**
 * 글쓰기 위치 등록 창의 검색 결과 mock 데이터입니다. 위치 검색 API(VWorld)를 연결하기 전까지 입력한 글자가 들어간 주소를 보여 주는 데 씁니다.
 * Figma `글쓰기_위치등록창_검색 결과`처럼 시·구(`region`)는 회색, 동/도로명(`place`)은 초록으로 나눠 그리도록 두 부분으로 나눠 둡니다.
 */
export const MOCK_WRITE_LOCATION_RESULTS = [
  { region: "서울시 성동구", place: "성수동1가" },
  { region: "서울시 성동구", place: "성수동2가" },
  { region: "서울시 성동구", place: "아차산로" },
  { region: "서울시 성동구", place: "연무장길" },
  { region: "서울시 광진구", place: "화양동" },
  { region: "서울시 노원구", place: "공릉동" },
];

/**
 * 게시글 수정 요청의 mock 결과입니다. 게시글 수정 API를 연결하기 전까지 수정 완료, 실패, 수정 횟수 제한 흐름을 확인하는 데 씁니다.
 * `shouldEditFail`을 `true`로 바꾸면 수정 실패 토스트가, `isEditRateLimited`를 `true`로 바꾸면 수정 횟수 초과 토스트와 `retryAfterSeconds`초 카운트다운이 나옵니다.
 */
export const MOCK_POST_EDIT_RESULT = {
  shouldEditFail: false,
  isEditRateLimited: false,
  retryAfterSeconds: 180,
};
