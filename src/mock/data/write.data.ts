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
