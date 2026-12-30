import { useTranslations } from "next-intl";
import { Icon, ListItemImage } from "@/components";
import { Link } from "@/i18n/navigation";
import type { MyPageComment } from "../../../../_types/MyPageComment";

/**
 * 내가 쓴 댓글 한 줄입니다. 댓글 내용, 작성일, 좋아요 수를 그리고 누르면 댓글을 단 게시글로 이동합니다.
 *
 * @remarks
 * - 높이는 시안대로 137px이고, 댓글에 사진이 있으면 오른쪽에 90px 사진이 붙어 138px입니다.
 * - 답글이면 언급한 닉네임을 초록 글자로 내용 앞에 붙입니다. 내용이 길면 한 줄로 자릅니다.
 *
 * @param comment - 보여 줄 댓글
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <ul>
 *   {comments.map((comment) => (
 *     <CommentCard key={comment.commentId} comment={comment} />
 *   ))}
 * </ul>
 * ```
 */
const CommentCard = ({ comment }: { comment: MyPageComment }) => {
  const t = useTranslations("MyPageCommentList");
  const { postId, mentionNickname, content, createdAt, likeCount, imageUrl } = comment;

  return (
    <li>
      <Link
        href={`/list/${postId}`}
        className="relative flex min-h-[137px] items-center gap-2 border-b border-divider-default px-5 pb-[23px] pt-6"
      >
        <span className="flex min-w-0 flex-1 flex-col">
          <span className="truncate text-h3-semibold text-neutral-normal-default">
            {mentionNickname && (
              <span className="text-brand-strongUseThis-default">@{mentionNickname} </span>
            )}
            {content}
          </span>
          <time
            dateTime={createdAt}
            className="mt-1 text-body2-regular leading-5 text-neutral-normal-default"
          >
            {createdAt.slice(0, 10).replaceAll("-", ".")}
          </time>
          <span className="mt-2 flex items-center gap-1 text-body2-regular leading-5 text-neutral-strong-placeholder">
            <Icon name="ItemStar" size={16} className="text-flatGray-50" />
            <span className="sr-only">{t("likeCount")}</span>
            {likeCount}
          </span>
        </span>

        {/* 댓글에는 카테고리가 없다. `category`는 사진이 없을 때의 타일에만 쓰여 화면에 나타나지 않는다. */}
        {imageUrl && <ListItemImage src={imageUrl} alt={t("imageAlt")} category="ETC" />}
      </Link>
    </li>
  );
};

export default CommentCard;
