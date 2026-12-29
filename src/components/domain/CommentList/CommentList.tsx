"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { ViewMoreComment } from "@/components/common";
import type { KebabMenuItem } from "@/components/common";
import type { CommentItemType } from "@/types/CommentItemType";
import CommentItem from "./_internal/CommentItem/CommentItem";
import ReplyList from "./_internal/ReplyList/ReplyList";
import type { CommentPage, UseFetchReplies } from "./CommentListTypes";

interface CommentListProps {
  /** 지금까지 불러온 댓글 페이지 */
  comments: CommentPage;
  /** 제목 옆에 보여 줄 전체 댓글 수 */
  totalCount: number;
  /** 댓글 더 보기 버튼을 눌렀을 때 호출합니다. */
  onLoadMore?: () => void;
  /** 댓글 하나의 답글을 불러오는 훅. 답글 n개 버튼으로 펼쳤을 때 호출됩니다. */
  useFetchReplies: UseFetchReplies;
  /** 댓글·답글 좋아요 버튼을 눌렀을 때 호출합니다. 두 번째 인자는 누르기 전 좋아요 여부입니다. */
  onFavoriteComment?: (commentId: number, isLike: boolean) => void;
  /** 답글 등록 버튼을 눌렀을 때 내용, 답글을 다는 댓글 ID와 함께 호출합니다. 등록에 성공하면 `true`를 돌려주고, 로그인 안내처럼 등록하지 않았으면 `false`를 돌려줍니다. 넘기지 않으면 답글 작성 칸을 열지 않습니다. */
  onSubmitReply?: (content: string, parentId: number) => Promise<boolean>;
  /** 댓글·답글 하나의 케밥 메뉴 항목을 돌려줍니다. 내 댓글이면 삭제, 다른 사람 댓글이면 신고·차단처럼 화면에서 정합니다. 넘기지 않으면 케밥 버튼만 그립니다. */
  getMenuItems?: (comment: CommentItemType) => KebabMenuItem[];
}

/**
 * 게시글 아래의 댓글 목록입니다. Figma `FNC-029_게시글_상세조회_PC`의 `Comments Section`을 따르고, 구조는 FI-FE `CommentList`를 PC 배치에 맞춰 옮겼습니다.
 *
 * @remarks
 * - 위에 구분선과 `댓글 {전체 수}` 제목을 두고, 그 아래 댓글을 40px 간격으로 쌓습니다.
 * - 답글 n개 버튼을 누르면 그 댓글 아래 회색 칸에 답글을 불러와 보여 줍니다.
 * - 더 불러올 댓글이 있으면 맨 아래에 댓글 n개 더 보기 버튼을 둡니다.
 * - 댓글의 답글 작성 버튼을 누르면 그 댓글 아래에 답글 작성 칸을 엽니다. 작성 칸은 한 번에 하나만 열고, 등록에 성공하면 닫습니다.
 * - 댓글·답글의 케밥 버튼을 누르면 `getMenuItems`가 돌려준 항목으로 메뉴를 엽니다.
 * - PC 시안에 댓글이 없을 때의 화면이 없어 빈 목록이면 제목만 그립니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <CommentList
 *   comments={comments}
 *   totalCount={post.commentCount}
 *   onLoadMore={fetchNextComments}
 *   useFetchReplies={useGetReplies}
 *   onFavoriteComment={toggleCommentLike}
 *   onSubmitReply={submitReply}
 *   getMenuItems={getCommentMenuItems}
 * />
 * ```
 */
const CommentList = ({
  comments,
  totalCount,
  onLoadMore,
  useFetchReplies,
  onFavoriteComment,
  onSubmitReply,
  getMenuItems,
}: CommentListProps) => {
  const t = useTranslations("CommentList");
  const [replyFormCommentId, setReplyFormCommentId] = useState<number | null>(null);

  return (
    <section className="flex flex-col">
      <h2 className="flex h-[60px] items-center gap-1 border-t border-divider-default text-h3-semibold text-layout-header-default">
        {t("title")}
        <span>{totalCount.toLocaleString()}</span>
      </h2>

      <ul className="mt-5 flex flex-col gap-10">
        {comments.comments.map((comment) => (
          <CommentItem
            key={comment.id}
            data={comment}
            onFavoriteComment={onFavoriteComment}
            menuItems={getMenuItems?.(comment)}
            isReplyFormOpen={replyFormCommentId === comment.id}
            onToggleReplyForm={() =>
              setReplyFormCommentId((id) => (id === comment.id ? null : comment.id))
            }
            onSubmitReply={
              onSubmitReply &&
              (async (content) => {
                const isSubmitted = await onSubmitReply(content, comment.id);
                if (isSubmitted) setReplyFormCommentId(null);
                return isSubmitted;
              })
            }
            replies={
              <ReplyList
                commentId={comment.id}
                useFetchReplies={useFetchReplies}
                onFavoriteComment={onFavoriteComment}
                getMenuItems={getMenuItems}
              />
            }
          />
        ))}
      </ul>

      {comments.hasNext && (
        <ViewMoreComment
          count={comments.remainingCount}
          onClick={onLoadMore}
          className="mt-10 self-center"
        />
      )}
    </section>
  );
};

export default CommentList;
