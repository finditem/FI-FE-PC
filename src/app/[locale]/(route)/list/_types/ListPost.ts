import type { LIST_SCOPES, LIST_TYPES } from "../_constants/LIST_CONST";

/** 분실/발견 탭(`?type`) 값입니다. */
export type ListType = (typeof LIST_TYPES)[number];

/** 전체·우리동네·경찰청 칩(`?scope`) 값입니다. */
export type ListScope = (typeof LIST_SCOPES)[number]["value"];

export type ListPostCategory =
  "ELECTRONICS" | "WALLET" | "ID_CARD" | "JEWELRY" | "BAG" | "CARD" | "ETC";

/** 경찰청 칩에서 보여 주는 경찰청 유실물 카드 한 장의 값입니다. 경찰청 유실물 API를 연결하면 응답 타입으로 바꿉니다. */
export interface PoliceListPost {
  /** 경찰청 관리 번호(`atcId`) */
  atcId: string;
  postType: "LOST" | "FOUND";
  category: ListPostCategory;
  title: string;
  /** 분실·습득 장소 */
  address: string;
  /** 비어 있으면 카테고리 아이콘을 보여 줍니다. */
  thumbnailUrl: string;
  /** 썸네일 오른쪽 아래에 보여 줄 사진 수. 0이면 숨깁니다. */
  imageCount: number;
  /** `YYYY-MM-DD` */
  createdAt: string;
  favoriteCount: number;
  viewCount: number;
}

/** 경찰청 칩 화면 한 페이지의 값입니다. 탭 개수와 전체 페이지 수를 함께 받습니다. */
export interface PoliceListPage {
  lostCount: number;
  foundCount: number;
  totalPages: number;
  posts: readonly PoliceListPost[];
}
