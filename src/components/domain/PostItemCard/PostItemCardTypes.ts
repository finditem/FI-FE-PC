import type { CategoryType } from "@/types/CategoryTypes";
import type { PostType } from "../PostListCard/PostListCardTypes";

/** 게시글 썸네일 카드 한 장의 값입니다. 게시글 API를 연결하면 응답 타입으로 바꿉니다. */
export interface PostItemCardPost {
  postId: number;
  postType: PostType;
  category: CategoryType;
  title: string;
  /** 비어 있으면 카테고리 아이콘을 보여 줍니다. */
  thumbnailUrl: string;
  /** `YYYY-MM-DD` */
  createdAt: string;
}
