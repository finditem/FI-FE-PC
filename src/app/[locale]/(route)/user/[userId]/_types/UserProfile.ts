import type { PostListCardPost, ReviewCardReview } from "@/components";
import type { USER_PROFILE_TABS } from "../_constants/USER_PROFILE_TABS";

export type UserProfileTab = (typeof USER_PROFILE_TABS)[number];

/** 사용자가 쓴 댓글 한 개 */
export interface UserComment {
  commentId: number;
  /** 댓글을 쓴 게시글. 카드를 누르면 이 게시글로 이동합니다. */
  postId: number;
  content: string;
  /** 작성 시각(ISO 8601) */
  createdAt: string;
  likeCount: number;
}

/** 다른 사용자의 프로필과 탭별 목록입니다. 사용자 프로필 API를 연결하면 응답 타입으로 바꿉니다. */
export interface UserProfile {
  userId: number;
  nickname: string;
  /** 비어 있으면 기본 프로필 아이콘을 그립니다. */
  profileImageUrl: string | null;
  posts: PostListCardPost[];
  comments: UserComment[];
  favorites: PostListCardPost[];
  reviews: ReviewCardReview[];
}
