"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Favorite, Icon, ViewMoreReply } from "@/components/common";
import type { KebabMenuItem } from "@/components/common";
import type { CommentItemType } from "@/types/CommentItemType";
import { cn } from "@/utils";
import CommentMenu from "../CommentMenu/CommentMenu";
import ReplyForm from "../ReplyForm/ReplyForm";

// 좋아요 수·날짜·가운뎃점은 같은 회색이고, 답글의 좋아요 수만 글자가 16px로 커진다.
const META_COLOR = "text-neutral-strong-placeholder";
const META_STYLE = cn("text-body2-regular", META_COLOR);

const formatCommentDate = (createdAt: string) => createdAt.slice(0, 10).replaceAll("-", ".");

interface CommentItemProps {
  /** 보여 줄 댓글 */
  data: CommentItemType;
  /** 답글 칸 안의 답글이면 `true`입니다. 작성자 칸이 좁아지고 날짜와 좋아요가 두 줄로 나뉩니다. (default: false) */
  isReply?: boolean;
  /** 답글 n개 버튼으로 펼쳤을 때 아래에 그릴 답글 목록. 댓글에서만 씁니다. */
  replies?: ReactNode;
  /** 좋아요 버튼을 눌렀을 때 호출합니다. 두 번째 인자는 누르기 전 좋아요 여부입니다. */
  onFavoriteComment?: (commentId: number, isLike: boolean) => void;
  /** 이 댓글 아래 답글 작성 칸이 열려 있는지 여부. 댓글에서만 씁니다. (default: false) */
  isReplyFormOpen?: boolean;
  /** 답글 작성 버튼을 눌렀을 때 호출합니다. 이미 열려 있으면 닫는 데 씁니다. */
  onToggleReplyForm?: () => void;
  /** 답글 등록 버튼을 눌렀을 때 내용과 함께 호출합니다. 등록에 성공하면 `true`를 돌려줍니다. */
  onSubmitReply?: (content: string) => Promise<boolean>;
  /** 케밥 버튼을 눌렀을 때 열 메뉴 항목. 넘기지 않으면 버튼만 그립니다. */
  menuItems?: KebabMenuItem[];
}

/**
 * 댓글 목록의 댓글·답글 한 줄입니다. Figma `FNC-029_게시글_상세조회_PC`의 `Comment`를 따릅니다.
 *
 * @remarks
 * - 왼쪽부터 작성자 칸(댓글 200px, 답글 134px), 본문, 케밥 버튼을 16px 간격으로 둡니다.
 * - 댓글은 본문 아래에 좋아요·날짜 한 줄과 답글 n개·답글 작성 버튼을 둡니다. 답글은 날짜 아래에 좋아요와 답글 작성을 둡니다.
 * - 댓글의 답글 작성 버튼을 누르면 답글 칸(펼쳤을 때) 아래에 `ReplyForm`을 엽니다. 답글을 등록하면 답글 칸을 펼칩니다.
 * - 답글 작성 칸은 Figma대로 답글 칸이 닫혀 있으면 댓글과 40px, 펼쳐져 있으면 답글 칸과 20px 띄웁니다.
 * - 케밥 버튼을 누르면 `menuItems`로 `CommentMenu`를 엽니다.
 * - 답글의 답글 작성은 아직 연결하지 않았습니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <CommentItem data={comment} replies={<ReplyList commentId={comment.id} {...rest} />} />
 * <CommentItem data={reply} isReply />
 * ```
 */
const CommentItem = ({
  data,
  isReply = false,
  replies,
  onFavoriteComment,
  isReplyFormOpen = false,
  onToggleReplyForm,
  onSubmitReply,
  menuItems = [],
}: CommentItemProps) => {
  const t = useTranslations("CommentList");
  const [isRepliesOpen, setIsRepliesOpen] = useState(false);
  const { id, authorResponse: author, content, createdAt, likeCount, isLike, deleted } = data;

  const date = (
    <time dateTime={createdAt} className={META_STYLE}>
      {formatCommentDate(createdAt)}
    </time>
  );

  const like = (
    <span
      className={cn(
        "flex items-center gap-1",
        META_COLOR,
        isReply ? "text-body1-regular" : "text-body2-regular"
      )}
    >
      <Favorite
        isActive={isLike}
        ariaLabel={t(isLike ? "unlikeAriaLabel" : "likeAriaLabel")}
        disabled={deleted}
        onClick={() => onFavoriteComment?.(id, isLike)}
      />
      {t("likeCount", { count: likeCount })}
    </span>
  );

  return (
    <li className="flex gap-4">
      <div className={cn("flex shrink-0 items-start gap-3.5", isReply ? "w-[134px]" : "w-[200px]")}>
        <span className="relative size-10 shrink-0 overflow-hidden rounded-full bg-fill-neutral-strong-default">
          {author.profileImage ? (
            <Image
              src={author.profileImage}
              alt={t("profileAlt", { nickname: author.nickName })}
              fill
              sizes="40px"
              className="object-cover"
            />
          ) : (
            <Icon name="UserProfile" size={40} />
          )}
        </span>
        <span className="line-clamp-2 break-all text-body1-medium text-layout-header-default">
          {author.nickName}
        </span>
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <p className="whitespace-pre-wrap break-all text-body1-regular text-layout-header-default">
          {content}
        </p>

        {isReply ? (
          <>
            {date}
            <div className="flex items-center gap-3">
              {like}
              {/* TODO(수현): 답글 작성 칸을 옮길 때 이 답글에 답글을 다는 칸을 연다. */}
              <button
                type="button"
                className="text-body1-medium text-neutral-strong-default hover:text-neutral-strong-hover active:text-neutral-strong-pressed"
              >
                {t("writeReply")}
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="flex items-center gap-2">
              {like}
              <span aria-hidden="true" className={META_STYLE}>
                &middot;
              </span>
              {date}
            </div>
            <ViewMoreReply
              text={t("replyCount", { count: data.childCommentCount })}
              isOpen={isRepliesOpen}
              onOpenChange={setIsRepliesOpen}
              onWriteReply={onToggleReplyForm}
              replyComponent={replies}
            />
            {isReplyFormOpen && onSubmitReply && (
              <div className={cn("-mr-9", isRepliesOpen ? "mt-3" : "mt-8")}>
                <ReplyForm
                  nickname={author.nickName}
                  onCancel={() => onToggleReplyForm?.()}
                  onSubmit={async (content) => {
                    const isSubmitted = await onSubmitReply(content);
                    if (isSubmitted) setIsRepliesOpen(true);
                    return isSubmitted;
                  }}
                />
              </div>
            )}
          </>
        )}
      </div>

      <CommentMenu items={menuItems} />
    </li>
  );
};

export default CommentItem;
