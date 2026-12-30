import type { CategoryType } from "@/types/CategoryTypes";

/** 썸네일이 없는 게시글 카드에 보여 줄 카테고리 아이콘 */
export const POST_ITEM_CARD_CATEGORY_ICON = {
  ELECTRONICS: "CategoryElectronics",
  WALLET: "CategoryWallet",
  ID_CARD: "CategoryIdCard",
  JEWELRY: "CategoryJewelry",
  BAG: "CategoryBag",
  CARD: "CategoryCard",
  ETC: "CategoryEtc",
} as const satisfies Record<CategoryType, string>;
