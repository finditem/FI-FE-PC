"use client";

import { useState } from "react";
import { CommentList, GuestLoginModal } from "@/components/domain";
import PostCommentInput from "../PostCommentInput/PostCommentInput";
import { usePostComments } from "../../_hooks/usePostComments/usePostComments";
import { AddedRepliesContext } from "../../_hooks/usePostReplies/AddedRepliesContext";
import { usePostReplies } from "../../_hooks/usePostReplies/usePostReplies";
import { useSubmitComment } from "../../_hooks/useSubmitComment/useSubmitComment";

// TODO(수현): 댓글 좋아요 API를 옮길 때 `onFavoriteComment`를 연결한다.
/**
 * 게시글 상세 아래의 댓글 구역입니다. 공통 `CommentList`에 이 화면의 댓글·답글 훅을 연결하고, 그 아래에 댓글 입력 칸을 둡니다.
 *
 * @remarks
 * - 댓글은 `usePostComments`로 6개씩, 답글은 `usePostReplies`로 2개씩 불러옵니다. 지금은 둘 다 mock 데이터를 씁니다.
 * - `PostCommentInput`으로 등록한 댓글은 목록 맨 앞에 붙습니다.
 * - 댓글의 답글 작성 칸에서 등록한 답글은 `useSubmitComment`로 mock 등록한 뒤 그 댓글의 답글 칸 맨 뒤에 붙습니다. 로그인하지 않았으면 공통 `GuestLoginModal`을 띄웁니다.
 * - 댓글 메뉴, 좋아요 요청은 아직 연결하지 않았습니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <PostComments />
 * ```
 */
const PostComments = () => {
  const { comments, totalCount, loadMore, addComment, addReply, addedReplies } = usePostComments();
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  const { submitComment: submitReply } = useSubmitComment({
    onLoginRequired: () => setIsLoginModalOpen(true),
    onSuccess: (reply, parentId) => parentId && addReply(parentId, reply),
  });

  // Figma 시안대로 댓글 목록과 입력 칸 사이를 24px 띄운다.
  return (
    <div className="flex flex-col gap-6">
      <AddedRepliesContext value={addedReplies}>
        <CommentList
          comments={comments}
          totalCount={totalCount}
          onLoadMore={loadMore}
          useFetchReplies={usePostReplies}
          onSubmitReply={submitReply}
        />
      </AddedRepliesContext>
      <PostCommentInput onSubmitted={addComment} />

      <GuestLoginModal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} />
    </div>
  );
};

export default PostComments;
