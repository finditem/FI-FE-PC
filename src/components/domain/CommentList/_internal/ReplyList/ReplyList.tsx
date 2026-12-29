"use client";

import { ViewMoreComment } from "@/components/common";
import type { KebabMenuItem } from "@/components/common";
import type { CommentItemType } from "@/types/CommentItemType";
import type { UseFetchReplies } from "../../CommentListTypes";
import CommentItem from "../CommentItem/CommentItem";

interface ReplyListProps {
  /** 답글을 불러올 댓글 ID */
  commentId: number;
  /** 답글을 불러오는 훅 */
  useFetchReplies: UseFetchReplies;
  /** 답글 좋아요 버튼을 눌렀을 때 호출합니다. */
  onFavoriteComment?: (commentId: number, isLike: boolean) => void;
  /** 답글 하나의 케밥 메뉴 항목을 돌려줍니다. */
  getMenuItems?: (reply: CommentItemType) => KebabMenuItem[];
}

/**
 * 댓글 아래 회색 칸에 그리는 답글 목록입니다. Figma `FNC-029_게시글_상세조회_PC`의 답글 칸을 따릅니다.
 *
 * @remarks
 * - 답글 n개 버튼으로 펼쳤을 때만 그려지므로, 그때 `useFetchReplies`로 답글을 불러옵니다.
 * - 칸은 시안대로 오른쪽 케밥 버튼 칸(간격 16px과 버튼 20px)까지 넓혀 그립니다.
 * - 불러온 답글이 없으면 아무것도 그리지 않고, 남은 답글이 있으면 아래에 더 보기 버튼을 둡니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <ReplyList commentId={comment.id} useFetchReplies={useGetReplies} />
 * ```
 */
const ReplyList = ({
  commentId,
  useFetchReplies,
  onFavoriteComment,
  getMenuItems,
}: ReplyListProps) => {
  const { data, fetchNextPage } = useFetchReplies({ commentId, enabled: true });

  if (!data || data.comments.length === 0) return null;

  return (
    <div className="-mr-9 flex flex-col gap-5 rounded-[10px] bg-layout_2depth py-5 pl-[22px] pr-4">
      <ul className="flex flex-col gap-5">
        {data.comments.map((reply) => (
          <CommentItem
            key={reply.id}
            data={reply}
            isReply
            onFavoriteComment={onFavoriteComment}
            menuItems={getMenuItems?.(reply)}
          />
        ))}
      </ul>

      {data.hasNext && (
        <ViewMoreComment
          count={data.remainingCount}
          onClick={fetchNextPage}
          className="self-center"
        />
      )}
    </div>
  );
};

export default ReplyList;
