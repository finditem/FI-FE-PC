/**
 * 메인홈 왼쪽 패널의 mock 데이터입니다. 게시글·장소 API를 연결하기 전까지 화면을 그리는 데 씁니다.
 * 값은 Figma 메인홈 시안(FNC-001-1)의 예시를 따릅니다. 썸네일이 없으면 카드가 카테고리 아이콘이나 회색 배경을 보여 줍니다.
 */
export const MOCK_HOME_NEIGHBORHOOD_ITEMS = [
  {
    postId: 1,
    postType: "LOST",
    category: "WALLET",
    title: "지갑-노랑색",
    thumbnailUrl: "",
    createdAt: "2026-07-27",
  },
  {
    postId: 2,
    postType: "FOUND",
    category: "ELECTRONICS",
    title: "아이폰 13 미드나이트",
    thumbnailUrl: "",
    createdAt: "2026-07-27",
  },
  {
    postId: 3,
    postType: "FOUND",
    category: "WALLET",
    title: "지갑-노랑색",
    thumbnailUrl: "",
    createdAt: "2026-07-27",
  },
  {
    postId: 4,
    postType: "FOUND",
    category: "ELECTRONICS",
    title: "아이폰 13 미드나이트",
    thumbnailUrl: "",
    createdAt: "2026-07-27",
  },
  {
    postId: 5,
    postType: "LOST",
    category: "CARD",
    title: "교통카드",
    thumbnailUrl: "",
    createdAt: "2026-07-27",
  },
  {
    postId: 6,
    postType: "FOUND",
    category: "BAG",
    title: "검정 백팩",
    thumbnailUrl: "",
    createdAt: "2026-07-27",
  },
] as const;

export const MOCK_HOME_NEIGHBORHOOD_PLACES = [
  {
    placeId: 1,
    type: "POPUP",
    name: "젠틀 몬스터 성수 팝업",
    address: "서울 성동구 연무장13길 11",
    station: "성수역",
    stationDistanceMeters: 234,
    operationStatus: "OPEN",
    schedule: "07.11 ~ 07.13",
    thumbnailUrl: "",
    isFavorite: false,
  },
  {
    placeId: 2,
    type: "CAFE",
    name: "대림창고",
    address: "서울 성동구 성수이로 78",
    station: "성수역",
    stationDistanceMeters: 234,
    operationStatus: "UPCOMING",
    schedule: "07:30~18:00",
    thumbnailUrl: "",
    isFavorite: false,
  },
  {
    placeId: 3,
    type: "RESTAURANT",
    name: "성수노루",
    address: "서울 성동구 연무장길 41",
    station: "성수역",
    stationDistanceMeters: 234,
    operationStatus: "OPEN",
    schedule: "11:00~21:00",
    thumbnailUrl: "",
    isFavorite: false,
  },
] as const;
