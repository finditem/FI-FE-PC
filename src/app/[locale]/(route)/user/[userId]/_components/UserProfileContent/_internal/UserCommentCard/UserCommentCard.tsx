import { useTranslations } from "next-intl";
import { Icon } from "@/components";
import { Link } from "@/i18n/navigation";
import type { UserComment } from "../../../../_types/UserProfile";

/**
 * 사용자 프로필 댓글 탭의 댓글 카드입니다. Figma `Frame 295`(21819:77136)를 따릅니다.
 *
 * @remarks
 * - 댓글 내용은 한 줄만 보여 주고, 누르면 댓글을 쓴 게시글(`/list/{postId}`)로 이동합니다.
 *
 * @param comment - 보여 줄 댓글
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <ul>
 *   <UserCommentCard comment={comment} />
 * </ul>
 * ```
 */
const UserCommentCard = ({ comment }: { comment: UserComment }) => {
  const t = useTranslations("UserProfilePage");
  const { postId, content, createdAt, likeCount } = comment;

  return (
    <li>
      <Link
        href={`/list/${postId}`}
        className="flex flex-col rounded-2xl border-[0.5px] border-labelsVibrant-quaternary px-[31.5px] py-[29.5px] transition-colors duration-150 bg-fill-neutral-normal-default hover:bg-fill-neutral-subtle-hover"
      >
        <span className="text-body1-semibold text-layout-header-default u-ellipsis">{content}</span>
        {/* TODO(지권): 댓글 API를 옮길 때 FI-FE의 useFormatDate로 "30분 전" 같은 상대 시간 표기로 바꾼다. */}
        <time
          dateTime={createdAt}
          className="mt-1 text-body2-regular leading-5 text-layout-body-default"
        >
          {createdAt.slice(0, 10).replaceAll("-", ".")}
        </time>
        <span className="mt-2 flex items-center gap-1 text-body2-regular leading-5 text-neutral-strong-placeholder">
          <Icon name="Heart" size={16} className="text-labelsVibrant-quaternary" />
          {t("likes", { count: likeCount })}
        </span>
      </Link>
    </li>
  );
};

export default UserCommentCard;
