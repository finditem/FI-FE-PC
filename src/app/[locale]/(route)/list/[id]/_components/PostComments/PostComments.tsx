"use client";

import { CommentList } from "@/components/domain";
import { usePostComments } from "../../_hooks/usePostComments/usePostComments";
import { usePostReplies } from "../../_hooks/usePostReplies/usePostReplies";

// TODO(수현): 댓글 좋아요 API를 옮길 때 `onFavoriteComment`를 연결한다.
/**
 * 게시글 상세 아래의 댓글 구역입니다. 공통 `CommentList`에 이 화면의 댓글·답글 훅을 연결합니다.
 *
 * @remarks
 * - 댓글은 `usePostComments`로 6개씩, 답글은 `usePostReplies`로 2개씩 불러옵니다. 지금은 둘 다 mock 데이터를 씁니다.
 * - 댓글 입력, 답글 작성, 댓글 메뉴, 좋아요 요청은 아직 연결하지 않았습니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <PostComments />
 * ```
 */
const PostComments = () => {
  const { comments, totalCount, loadMore } = usePostComments();

  return (
    <CommentList
      comments={comments}
      totalCount={totalCount}
      onLoadMore={loadMore}
      useFetchReplies={usePostReplies}
    />
  );
};

export default PostComments;
