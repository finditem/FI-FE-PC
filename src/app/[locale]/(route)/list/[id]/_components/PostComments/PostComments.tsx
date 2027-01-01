"use client";

import { useState } from "react";
import { CommentList, GuestLoginModal } from "@/components/domain";
import PostCommentInput from "../PostCommentInput/PostCommentInput";
import { usePostComments } from "../../_hooks/usePostComments/usePostComments";
import { AddedRepliesContext } from "../../_hooks/usePostReplies/AddedRepliesContext";
import { usePostReplies } from "../../_hooks/usePostReplies/usePostReplies";
import { useSubmitComment } from "../../_hooks/useSubmitComment/useSubmitComment";
import {
  applyCommentLike,
  CommentLikesContext,
} from "../../_hooks/useToggleCommentLike/CommentLikesContext";
import { useToggleCommentLike } from "../../_hooks/useToggleCommentLike/useToggleCommentLike";

/**
 * 게시글 상세 아래의 댓글 구역입니다. 공통 `CommentList`에 이 화면의 댓글·답글 훅을 연결하고, 그 아래에 댓글 입력 칸을 둡니다.
 *
 * @remarks
 * - 댓글은 `usePostComments`로 6개씩, 답글은 `usePostReplies`로 2개씩 불러옵니다. 지금은 둘 다 mock 데이터를 씁니다.
 * - `PostCommentInput`으로 등록한 댓글은 목록 맨 앞에 붙습니다.
 * - 댓글의 답글 작성 칸에서 등록한 답글은 `useSubmitComment`로 mock 등록한 뒤 그 댓글의 답글 칸 맨 뒤에 붙습니다. 로그인하지 않았으면 공통 `GuestLoginModal`을 띄웁니다.
 * - 댓글·답글 좋아요는 `useToggleCommentLike`로 mock 요청하고, 바뀐 상태를 댓글과 답글에 덮어씁니다. 로그인하지 않았으면 같은 `GuestLoginModal`을 띄웁니다.
 * - 댓글 메뉴는 아직 연결하지 않았습니다.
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
  const openLoginModal = () => setIsLoginModalOpen(true);

  const { submitComment: submitReply } = useSubmitComment({
    onLoginRequired: openLoginModal,
    onSuccess: (reply, parentId) => parentId && addReply(parentId, reply),
  });
  const { likes, toggleCommentLike } = useToggleCommentLike(openLoginModal);

  // Figma 시안대로 댓글 목록과 입력 칸 사이를 24px 띄운다.
  return (
    <div className="flex flex-col gap-6">
      <AddedRepliesContext value={addedReplies}>
        <CommentLikesContext value={likes}>
          <CommentList
            comments={{
              ...comments,
              comments: comments.comments.map((comment) => applyCommentLike(comment, likes)),
            }}
            totalCount={totalCount}
            onLoadMore={loadMore}
            useFetchReplies={usePostReplies}
            onSubmitReply={submitReply}
            onFavoriteComment={toggleCommentLike}
          />
        </CommentLikesContext>
      </AddedRepliesContext>
      <PostCommentInput onSubmitted={addComment} />

      <GuestLoginModal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} />
    </div>
  );
};

export default PostComments;
