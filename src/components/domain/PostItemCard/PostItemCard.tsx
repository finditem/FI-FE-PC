import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Icon } from "@/components";
import { cn } from "@/utils";
import { POST_ITEM_CARD_CATEGORY_ICON } from "./constantPostItemCard";
import type { PostItemCardPost } from "./PostItemCardTypes";

const TAG_STYLE = "h-5 rounded-full px-2.5 text-[11px] font-semibold leading-[14px] flex-center";

/**
 * 게시글 썸네일 카드입니다. 썸네일, 분실/발견과 카테고리 태그, 제목, 등록일을 보여 주고 누르면 게시글 상세로 옮깁니다.
 *
 * @remarks
 * - 홈 동네 분실물 보관함과 게시글 상세의 비슷한 분실물에서 같은 Figma `분실물 카드`를 씁니다. 높이는 218px이고 너비는 부모를 채웁니다.
 * - 썸네일이 없으면 카테고리 아이콘을 회색 배경 가운데에 그립니다.
 * - 태그 글꼴(11px)은 대응하는 타이포 토큰이 없어 값을 그대로 씁니다.
 * - 마우스를 올리면 그림자가 shadow2로 짙어지고, 누르는 동안에는 기본 그림자로 돌아갑니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <PostItemCard item={item} />
 * ```
 */
const PostItemCard = ({ item }: { item: PostItemCardPost }) => {
  const t = useTranslations("PostItemCard");
  const { postId, postType, category, title, thumbnailUrl, createdAt } = item;

  return (
    <Link
      href={`/list/${postId}`}
      className="flex h-[218px] w-full flex-col rounded-[16.38px] shadow-[0_0_6px_rgba(0,0,0,0.04)] transition-shadow duration-150 hover:shadow-[0_0_2px_rgba(0,0,0,0.05),0_4px_8px_rgba(0,0,0,0.08)] active:shadow-[0_0_6px_rgba(0,0,0,0.04)]"
    >
      <span className="relative h-[132px] w-full overflow-hidden rounded-t-[16.38px] border-x-[0.5px] border-t-[0.5px] border-divider-default bg-fill-neutralInversed-moderate-default flex-center">
        {thumbnailUrl ? (
          <Image
            src={thumbnailUrl}
            alt={t("thumbnailAlt", { title })}
            fill
            className="object-cover"
          />
        ) : (
          <Icon
            name={POST_ITEM_CARD_CATEGORY_ICON[category]}
            size={48}
            className="text-labelsVibrant-tertiary"
          />
        )}
      </span>

      <span className="flex h-[86px] w-full flex-col justify-center gap-2 rounded-b-[16.38px] border-x-[0.5px] border-b-[0.5px] border-divider-default bg-white px-3">
        <span className="flex gap-1">
          {/* Figma `Accents/Red`(#ff383c)는 글자색 토큰으로 쓸 수 없어 값을 그대로 쓴다. */}
          <span
            className={cn(
              TAG_STYLE,
              postType === "LOST"
                ? "text-[#ff383c] bg-fill-accent-lostBtn"
                : "text-brand-strong-default bg-fill-brand-subtle-default"
            )}
          >
            {t(`postType.${postType}`)}
          </span>
          <span
            className={cn(TAG_STYLE, "text-neutral-strong-default bg-fill-neutral-strong-default")}
          >
            {t(`category.${category}`)}
          </span>
        </span>

        <span className="flex min-w-0 flex-col gap-1.5 px-1">
          <span className="truncate text-body2-semibold text-layout-header-default">{title}</span>
          <span className="flex items-center gap-1">
            <Icon name="PlaceCalendar" size={14} />
            <time dateTime={createdAt} className="text-caption1-medium text-layout-body-default">
              {createdAt}
            </time>
          </span>
        </span>
      </span>
    </Link>
  );
};

export default PostItemCard;
