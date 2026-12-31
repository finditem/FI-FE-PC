import { useTranslations } from "next-intl";
import { Badge, Icon } from "@/components";
import type { Notice } from "../../../_types/Notice";
import NoticeLikeButton from "./_internal/NoticeLikeButton/NoticeLikeButton";

/**
 * 공지사항 상세의 본문입니다. 뱃지, 제목, 등록일과 작성자, 내용, 추천·조회 수를 그립니다.
 *
 * @remarks
 * - 시안의 NEW 뱃지는 공통 `Badge`의 글자 뱃지와 크기는 같고 초록색(`[Fill]/Brand/Normal`)만 달라 이 화면에서 직접 그립니다.
 * - 내용의 줄바꿈은 그대로 보여 줍니다.
 *
 * @param notice - 보여 줄 공지사항
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <NoticeDetailContent notice={notice} />
 * ```
 */
const NoticeDetailContent = ({ notice }: { notice: Notice }) => {
  const t = useTranslations("NoticeDetailContent");
  const { title, content, authorName, createdAt, likeCount, viewCount, likeStatus } = notice;

  return (
    <article className="mt-6 flex flex-col gap-3 break-words">
      {(notice.isNew || notice.isHot) && (
        <div className="flex gap-1">
          {notice.isNew && (
            <span className="rounded-full px-2 py-1 text-caption2-medium text-white bg-fill-brand-normal-default">
              {t("newBadge")}
            </span>
          )}
          {notice.isHot && <Badge variant="hot" type="text" />}
        </div>
      )}

      <div className="flex flex-col gap-1">
        <h1 className="text-[20px] font-semibold leading-6 text-layout-header-default">{title}</h1>
        <div className="flex items-center gap-2 text-body2-regular leading-5 text-layout-body-default">
          <time dateTime={createdAt}>{createdAt.slice(0, 10).replaceAll("-", ".")}</time>
          <span aria-hidden={true} className="size-0.5 rounded-full bg-flatGray-500" />
          <span>{authorName}</span>
        </div>
      </div>

      <p className="mt-3 whitespace-pre-line text-body1-regular text-layout-header-default">
        {content}
      </p>

      <div className="flex gap-3 text-body2-regular leading-5 text-neutral-strong-placeholder">
        <NoticeLikeButton likeCount={likeCount} initialIsLiked={likeStatus} />
        <span className="flex items-center gap-1">
          <Icon name="Eye" size={16} className="text-labelsVibrant-quaternary" />
          {t("viewCount", { count: viewCount })}
        </span>
      </div>
    </article>
  );
};

export default NoticeDetailContent;
