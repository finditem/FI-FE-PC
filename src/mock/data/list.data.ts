/**
 * 경찰청 칩 화면의 경찰청 유실물 mock 데이터. 경찰청 유실물 API를 연결하기 전까지 화면을 그리는 데 쓴다.
 * 값은 Figma 게시글 목록 경찰청 칩 시안(FNC-020)의 예시를 따른다. 탭 개수(128)와 페이지 수(10)도 시안 값이다.
 * 분실/발견 탭마다 한 페이지(16개)를 만들고, 각 줄 4번째 카드만 사진이 있다.
 */
const createPolicePosts = (postType: "LOST" | "FOUND") =>
  Array.from({ length: 16 }, (_, index) => ({
    atcId: `${postType === "LOST" ? "L" : "F"}2025111100${String(index + 1).padStart(2, "0")}`,
    postType,
    category: "ELECTRONICS" as const,
    title: "게시글 제목",
    address: "서울특별시 노원구 00동",
    thumbnailUrl: index % 4 === 3 ? "/mock/list-police-wallet.webp" : "",
    imageCount: 5,
    createdAt: "2025-11-11",
    favoriteCount: 12,
    viewCount: 24,
  }));

export const MOCK_LIST_POLICE_PAGES = {
  lost: { lostCount: 128, foundCount: 128, totalPages: 10, posts: createPolicePosts("LOST") },
  found: { lostCount: 128, foundCount: 128, totalPages: 10, posts: createPolicePosts("FOUND") },
};

/**
 * 필터 패널 지역 검색창의 추천 지역 mock 데이터. 지역 검색 API(VWorld)를 옮기기 전까지 입력값이 들어간 항목만 보여 준다.
 * 값은 Figma 필터 패널 지역 검색 시안의 예시를 따른다.
 */
export const MOCK_LIST_REGION_SUGGESTIONS = ["서울시 광진구", "경기 광명시"];
