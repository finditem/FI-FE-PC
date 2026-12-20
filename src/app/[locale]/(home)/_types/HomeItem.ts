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

/** 동네 분실물 보관함 더보기 목록의 게시글 한 줄 값입니다. 게시글 API를 연결하면 FI-FE의 `PostItem`으로 바꿉니다. */
export interface HomeFeedPost extends HomeItem {
  /** 게시글 위치. 주소와 등록일 사이에 가운뎃점을 넣어 한 줄로 보여 줍니다. */
  address: string;
  /** 본문 요약. 한 줄을 넘으면 말줄임표로 자릅니다. */
  summary: string;
  favoriteCount: number;
  viewCount: number;
  /** `true`면 제목 앞에 새 글 뱃지(N)를 보여 줍니다. */
  isNew: boolean;
  /** `true`면 제목 앞에 인기 글 뱃지(H)를 보여 줍니다. 새 글 뱃지와 함께 올 수 있습니다. */
  isHot: boolean;
}
