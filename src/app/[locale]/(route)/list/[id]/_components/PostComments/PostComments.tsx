"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { ReportModal } from "@/components/common";
import type { KebabMenuItem } from "@/components/common";
import { CommentList, GuestLoginModal } from "@/components/domain";
import { MOCK_LIST_DETAIL_VIEWER } from "@/mock/data";
import type { CommentItemType } from "@/types/CommentItemType";
import BlockAuthorModal from "../BlockAuthorModal/BlockAuthorModal";
import PostCommentInput from "../PostCommentInput/PostCommentInput";
import { useDeleteComment } from "../../_hooks/useDeleteComment/useDeleteComment";
import { usePostComments } from "../../_hooks/usePostComments/usePostComments";
import { AddedRepliesContext } from "../../_hooks/usePostReplies/AddedRepliesContext";
import { usePostReplies } from "../../_hooks/usePostReplies/usePostReplies";
import { useSubmitComment } from "../../_hooks/useSubmitComment/useSubmitComment";

// TODO(수현): 확인 필요 - Figma 메뉴 글자색 `Accents/Red`(#ff383c)는 Tailwind 설정에 연결된 토큰이 없어 값을 그대로 쓴다.
const MENU_TEXT_COLOR = "text-[#ff383c]";

// TODO(수현): 댓글 좋아요 API를 옮길 때 `onFavoriteComment`를 연결한다.
/**
 * 게시글 상세 아래의 댓글 구역입니다. 공통 `CommentList`에 이 화면의 댓글·답글 훅을 연결하고, 그 아래에 댓글 입력 칸을 둡니다.
 *
 * @remarks
 * - 댓글은 `usePostComments`로 6개씩, 답글은 `usePostReplies`로 2개씩 불러옵니다. 지금은 둘 다 mock 데이터를 씁니다.
 * - `PostCommentInput`으로 등록한 댓글은 목록 맨 앞에 붙습니다.
 * - 댓글의 답글 작성 칸에서 등록한 답글은 `useSubmitComment`로 mock 등록한 뒤 그 댓글의 답글 칸 맨 뒤에 붙습니다. 로그인하지 않았으면 공통 `GuestLoginModal`을 띄웁니다.
 * - 댓글 메뉴는 Figma `FNC-034_댓글_메뉴`를 따릅니다. 삭제할 수 있는 내 댓글이면 댓글 삭제하기를 `useDeleteComment`로 바로 요청하고, 다른 사람의 댓글이면 작성자 신고하기(`ReportModal`)·차단하기(`BlockAuthorModal`)를 엽니다. 신고·차단은 로그인하지 않았으면 `GuestLoginModal`을 띄웁니다.
 * - 좋아요 요청은 아직 연결하지 않았습니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <PostComments />
 * ```
 */
const PostComments = () => {
  const t = useTranslations("PostComments");
  const tPost = useTranslations("PostInformation");
  const { comments, totalCount, loadMore, addComment, addReply, addedReplies, removeComment } =
    usePostComments();
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [reportCommentId, setReportCommentId] = useState<number | null>(null);
  const [isBlockOpen, setIsBlockOpen] = useState(false);

  const { submitComment: submitReply } = useSubmitComment({
    onLoginRequired: () => setIsLoginModalOpen(true),
    onSuccess: (reply, parentId) => parentId && addReply(parentId, reply),
  });
  const { deleteComment } = useDeleteComment(removeComment);

  // TODO(수현): 로그인 상태를 옮길 때 mock 대신 실제 로그인 여부로 바꾼다.
  const requireLogin = (action: () => void) => () => {
    if (!MOCK_LIST_DETAIL_VIEWER.isLoggedIn) {
      setIsLoginModalOpen(true);
      return;
    }
    action();
  };

  const getMenuItems = (comment: CommentItemType): KebabMenuItem[] => {
    if (comment.deleted) return [];

    if (comment.canDelete) {
      return [
        {
          text: t("deleteComment"),
          icon: { name: "Trash01" },
          textColor: MENU_TEXT_COLOR,
          onClick: () => deleteComment(comment.id),
        },
      ];
    }

    return [
      {
        text: tPost("reportAuthor"),
        icon: { name: "UserReport" },
        textColor: MENU_TEXT_COLOR,
        onClick: requireLogin(() => setReportCommentId(comment.id)),
      },
      {
        text: tPost("blockAuthor"),
        icon: { name: "UserBlock" },
        textColor: MENU_TEXT_COLOR,
        onClick: requireLogin(() => setIsBlockOpen(true)),
      },
    ];
  };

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
          getMenuItems={getMenuItems}
        />
      </AddedRepliesContext>
      <PostCommentInput onSubmitted={addComment} />

      <GuestLoginModal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} />
      <ReportModal
        isOpen={reportCommentId !== null}
        onClose={() => setReportCommentId(null)}
        targetType="COMMENT"
        targetId={reportCommentId ?? 0}
      />
      <BlockAuthorModal isOpen={isBlockOpen} onClose={() => setIsBlockOpen(false)} />
    </div>
  );
};

export default PostComments;
