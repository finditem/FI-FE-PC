export type HomePostType = "LOST" | "FOUND";

export type HomeItemCategory =
  "ELECTRONICS" | "WALLET" | "ID_CARD" | "JEWELRY" | "BAG" | "CARD" | "ETC";

/** 동네 분실물 보관함 카드 한 장의 값입니다. 게시글 API를 연결하면 응답 타입으로 바꿉니다. */
export interface HomeItem {
  postId: number;
  postType: HomePostType;
  category: HomeItemCategory;
  title: string;
  /** 비어 있으면 카테고리 아이콘을 보여 줍니다. */
  thumbnailUrl: string;
  /** `YYYY-MM-DD` */
  createdAt: string;
}
