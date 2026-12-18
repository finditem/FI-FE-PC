import type { CategoryType } from "@/types/CategoryTypes";

/**
 * 사진이 없는 게시글 썸네일 자리에 그리는 카테고리 타일 아이콘입니다.
 * 회색 사각형 배경과 흰색 글리프가 함께 그려진 90×90 아이콘이라 별도 배경 없이 씁니다.
 */
export const CATEGORY_TILE_ICON = {
  ELECTRONICS: "Electronics",
  WALLET: "Wallet",
  ID_CARD: "IdCard",
  JEWELRY: "Jewelry",
  BAG: "Bag",
  CARD: "Card",
  ETC: "Etc",
} as const satisfies Record<CategoryType, string>;
