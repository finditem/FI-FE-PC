import Image from "next/image";
import { useTranslations } from "next-intl";
import { Badge, Icon } from "@/components";
import { Link } from "@/i18n/navigation";
import type { Notice } from "../../_types/Notice";

/**
 * 공지사항 목록의 한 줄입니다. 누르면 공지사항 상세(`/notice/{noticeId}`)로 이동합니다.
 *
 * @remarks
 * - 제목, 등록일, 추천·조회 수를 왼쪽에, 사진이 있으면 90px 사진을 오른쪽에 둡니다. 줄 높이는 사진이 없으면 121px, 있으면 138px입니다.
 * - 구분선은 시안처럼 줄 높이 안에 들어가도록 가상 요소로 그리고, 마지막 줄에는 그리지 않습니다.
 * - 마우스를 올린 색은 시안에 없어 게시글 목록(`PostListItem`)과 같게 맞췄습니다.
 *
 * @param notice - 보여 줄 공지사항
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <ul>
 *   <NoticeListItem notice={notice} />
 * </ul>
 * ```
 */
const NoticeListItem = ({ notice }: { notice: Notice }) => {
  const t = useTranslations("NoticeListItem");
  const { noticeId, title, createdAt, likeCount, viewCount, thumbnailUrl, isNew, isHot } = notice;

  const counts = [
    { icon: "Like", label: t("likeCount"), count: likeCount },
    { icon: "Eye", label: t("viewCount"), count: viewCount },
  ] as const;

  return (
    <li className="relative after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-labelsVibrant-quaternary last:after:hidden">
      <Link
        href={`/notice/${noticeId}`}
        className="flex items-center gap-2 px-5 py-6 transition-colors hover:bg-fill-neutral-strong-hover"
      >
        <span className="flex min-w-0 flex-1 flex-col gap-1">
          <span className="flex h-[25px] items-center gap-1">
            {isNew && <Badge variant="new" />}
            {isHot && <Badge variant="hot" />}
            <span className="truncate text-h3-semibold text-neutral-strong-default">{title}</span>
          </span>
          <time
            dateTime={createdAt}
            className="text-body2-regular leading-5 text-neutral-strong-default"
          >
            {createdAt.slice(0, 10).replaceAll("-", ".")}
          </time>

          <span className="mt-1 flex gap-2">
            {counts.map(({ icon, label, count }) => (
              <span
                key={icon}
                className="flex items-center gap-1 text-caption1-regular text-neutral-strong-placeholder"
              >
                <Icon name={icon} size={16} className="text-labelsVibrant-quaternary" />
                <span className="sr-only">{label}</span>
                {count}
              </span>
            ))}
          </span>
        </span>

        {thumbnailUrl && (
          <Image
            src={thumbnailUrl}
            alt=""
            width={90}
            height={90}
            className="size-[90px] shrink-0 rounded-[10px] object-cover"
          />
        )}
      </Link>
    </li>
  );
};

export default NoticeListItem;
