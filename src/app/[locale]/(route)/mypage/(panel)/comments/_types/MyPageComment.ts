/** 내가 쓴 댓글 한 개의 값입니다. 댓글 목록 API를 연결하면 응답 타입으로 바꿉니다. */
export interface MyPageComment {
  commentId: number;
  /** 댓글을 단 게시글 */
  postId: number;
  /** 답글에서 언급한 사용자의 닉네임. 답글이 아니면 없습니다. */
  mentionNickname?: string;
  content: string;
  /** 작성 시각(ISO 8601) */
  createdAt: string;
  likeCount: number;
  /** 댓글에 붙인 사진. 없으면 글만 보여 줍니다. */
  imageUrl?: string;
}

/** 댓글 정렬 값. `"LATEST"`: 최신순, `"OLDEST"`: 오래된 순 */
export type CommentSort = "LATEST" | "OLDEST";
