import type { ListPostCategory } from "../../_types/ListPost";

export type ListDetailPostStatus = "SEARCHING" | "FOUND";

/** 게시글 상세 화면에서 보여 주는 게시글 값입니다. 게시글 상세 API를 연결하면 응답 타입으로 바꿉니다. */
export interface ListDetailPost {
  postId: number;
  postType: "LOST" | "FOUND";
  /** 찾는 중이면 `SEARCHING`, 작성자가 찾았음으로 바꾸면 `FOUND`입니다. */
  postStatus: ListDetailPostStatus;
  category: ListPostCategory;
  title: string;
  content: string;
  /** 캐러셀에 보여 줄 사진 주소. 첫 장이 대표 사진입니다. */
  imageUrls: readonly string[];
  author: {
    nickname: string;
    /** 비어 있으면 기본 프로필 아이콘을 보여 줍니다. */
    profileImageUrl: string;
    postCount: number;
    chatCount: number;
  };
  /** 분실·습득 장소 */
  address: string;
  /** 분실·습득일. `YYYY-MM-DD` */
  lostDate: string;
  /** ISO 8601 */
  createdAt: string;
  viewCount: number;
  favoriteCount: number;
  commentCount: number;
  isFavorite: boolean;
}
