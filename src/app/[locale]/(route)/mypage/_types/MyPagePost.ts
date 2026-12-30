import type { PostListCardPost, PostStatus } from "@/components";

/** 마이페이지 목록의 게시글 한 개입니다. 카드에 그리는 값에 찾음 여부 필터가 쓰는 진행 상태를 더했습니다. */
export interface MyPagePost extends PostListCardPost {
  postStatus: PostStatus;
}
