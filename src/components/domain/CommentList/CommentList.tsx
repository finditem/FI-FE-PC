"use client";

import { useTranslations } from "next-intl";
import { ViewMoreComment } from "@/components/common";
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
}

/**
 * 게시글 아래의 댓글 목록입니다. Figma `FNC-029_게시글_상세조회_PC`의 `Comments Section`을 따르고, 구조는 FI-FE `CommentList`를 PC 배치에 맞춰 옮겼습니다.
 *
 * @remarks
 * - 위에 구분선과 `댓글 {전체 수}` 제목을 두고, 그 아래 댓글을 40px 간격으로 쌓습니다.
 * - 답글 n개 버튼을 누르면 그 댓글 아래 회색 칸에 답글을 불러와 보여 줍니다.
 * - 더 불러올 댓글이 있으면 맨 아래에 댓글 n개 더 보기 버튼을 둡니다.
 * - 댓글 입력, 답글 작성, 댓글 메뉴는 아직 연결하지 않았습니다. PC 시안에 댓글이 없을 때의 화면이 없어 빈 목록이면 제목만 그립니다.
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
 * />
 * ```
 */
const CommentList = ({
  comments,
  totalCount,
  onLoadMore,
  useFetchReplies,
  onFavoriteComment,
}: CommentListProps) => {
  const t = useTranslations("CommentList");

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
            replies={
              <ReplyList
                commentId={comment.id}
                useFetchReplies={useFetchReplies}
                onFavoriteComment={onFavoriteComment}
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
