import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Icon } from "@/components";
import { cn } from "@/utils";
import { CATEGORY_ICON } from "../../../../_constants/HOME_CONST";
import type { HomeFeedPost } from "../../../../_types/HomeItem";

const TAG_STYLE = "h-6 rounded-full px-3 text-caption1-semibold flex-center";

/**
 * 게시글 목록 패널의 게시글 한 줄입니다. 썸네일, 분실/발견과 카테고리 태그, 새 글·인기 글 뱃지, 제목, 주소·등록일, 요약, 찜·조회 수를 보여 줍니다.
 *
 * @remarks
 * - 썸네일이 없으면 카테고리 아이콘을 회색 배경 가운데에 그립니다.
 * - 구성은 FI-FE `PostListItem`을 따르고, 크기와 색은 PC 시안(썸네일 왼쪽, 137px)에 맞췄습니다.
 * - 본문 줄은 글꼴 토큰의 줄 높이(19.6px) 대신 Figma 텍스트 박스 높이(제목 25px, 나머지 20px)로 맞춰 줄 위치가 시안과 같게 합니다.
 *
 * @param post - 보여 줄 게시글
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <PostFeedItem post={post} />
 * ```
 */
const PostFeedItem = ({ post }: { post: HomeFeedPost }) => {
  const t = useTranslations("PostFeedItem");
  const {
    postId,
    postType,
    category,
    title,
    thumbnailUrl,
    createdAt,
    address,
    summary,
    favoriteCount,
    viewCount,
    isNew,
    isHot,
  } = post;

  const counts = [
    { icon: "ItemStar", label: t("favoriteCount"), count: favoriteCount },
    { icon: "Eye", label: t("viewCount"), count: viewCount },
  ] as const;

  return (
    <li>
      {/* 찜·조회 수의 sr-only 텍스트(absolute)가 스크롤 영역 밖 문서 높이를 늘리지 않도록 기준 위치를 링크로 둔다. */}
      <Link
        href={`/list/${postId}`}
        className="relative flex gap-3 border-b border-divider-default bg-white px-10 pb-[29px] pt-[30px]"
      >
        {/* Figma 썸네일 배경(사진 #eaeaea, 사진 없음 #efefef)은 대응하는 토큰이 없어 값을 그대로 쓴다. */}
        <span
          className={cn(
            "relative size-[137px] shrink-0 overflow-hidden rounded-[15.22px] flex-center",
            thumbnailUrl ? "bg-[#eaeaea]" : "bg-[#efefef]"
          )}
        >
          {thumbnailUrl ? (
            <Image
              src={thumbnailUrl}
              alt={t("thumbnailAlt", { title })}
              fill
              sizes="137px"
              className="object-cover"
            />
          ) : (
            <Icon name={CATEGORY_ICON[category]} size={70} className="text-white" />
          )}
        </span>

        <span className="flex min-w-0 flex-1 flex-col gap-2">
          <span className="flex gap-2">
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
              className={cn(
                TAG_STYLE,
                "text-neutral-strong-default bg-fill-neutral-strong-default"
              )}
            >
              {t(`category.${category}`)}
            </span>
          </span>

          <span className="flex flex-col gap-1">
            <span className="flex h-[25px] items-center gap-1">
              {isNew && <Icon name="NewBadge" size={14} title={t("newBadge")} />}
              {isHot && <Icon name="HotBadge" size={14} title={t("hotBadge")} />}
              <span className="truncate text-h3-semibold text-neutral-strong-default">{title}</span>
            </span>
            <span className="truncate text-body2-regular leading-5 text-neutral-strong-default">
              {address} &middot;{" "}
              {/* TODO(수현): 게시글 API를 옮길 때 FI-FE의 useFormatDate로 날짜 표기를 바꾼다. */}
              <time dateTime={createdAt}>{createdAt.replaceAll("-", ".")}</time>
            </span>
          </span>

          <span className="truncate text-body2-medium leading-5 text-neutral-strong-default">
            {summary}
          </span>

          <span className="flex gap-2">
            {counts.map(({ icon, label, count }) => (
              <span
                key={icon}
                className="flex items-center gap-1 text-body2-regular leading-5 text-neutral-strong-placeholder"
              >
                <Icon name={icon} size={16} className="text-labelsVibrant-quaternary" />
                <span className="sr-only">{label}</span>
                {count}
              </span>
            ))}
          </span>
        </span>
      </Link>
    </li>
  );
};

export default PostFeedItem;
