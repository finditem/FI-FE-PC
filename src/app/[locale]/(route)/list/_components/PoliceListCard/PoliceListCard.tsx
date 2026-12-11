import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Icon } from "@/components";
import { cn } from "@/utils";
import { CATEGORY_ICON } from "../../_constants/LIST_CONST";
import type { PoliceListPost } from "../../_types/ListPost";

const TAG_STYLE = "h-6 rounded-full px-3 text-caption1-semibold flex-center";

/**
 * 경찰청 칩에서 보여 주는 경찰청 유실물 카드입니다. 썸네일, 경찰청 뱃지, 사진 수, 분실/발견과 카테고리 태그, 제목, 주소, 등록일, 찜·조회 수를 보여 줍니다.
 *
 * @remarks
 * - 썸네일이 없으면 카테고리 아이콘을 회색 배경 가운데에 그립니다.
 * - 카드 높이는 Figma처럼 448px로 고정합니다. 경찰청 카드에는 요약 줄이 없어 아래가 비어 있습니다.
 * - 상세 주소는 FI-FE 경찰청 상세(`/public-data/{type}/{atcId}`)를 따릅니다.
 *
 * @param post - 보여 줄 경찰청 유실물
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <PoliceListCard post={post} />
 * ```
 */
const PoliceListCard = ({ post }: { post: PoliceListPost }) => {
  const t = useTranslations("PoliceListCard");
  const {
    atcId,
    postType,
    category,
    title,
    address,
    thumbnailUrl,
    imageCount,
    createdAt,
    favoriteCount,
    viewCount,
  } = post;

  const counts = [
    { icon: "ItemStar", size: 14, label: t("favoriteCount"), count: favoriteCount },
    { icon: "Eye", size: 16, label: t("viewCount"), count: viewCount },
  ] as const;

  return (
    <li>
      {/* TODO(수현): 경찰청 유실물 상세 화면을 옮길 때 이 주소에 라우트를 만든다. */}
      <Link
        href={`/public-data/${postType.toLowerCase()}/${atcId}`}
        className="relative flex h-[448px] w-[270px] flex-col overflow-hidden rounded-3xl bg-white shadow-[0_0_10px_rgba(0,0,0,0.1)]"
      >
        {/* Figma 썸네일 배경(#efefef)은 대응하는 토큰이 없어 값을 그대로 쓴다. */}
        <span className="relative h-[272px] shrink-0 bg-[#efefef] flex-center">
          {thumbnailUrl ? (
            <Image
              src={thumbnailUrl}
              alt={t("thumbnailAlt", { title })}
              fill
              sizes="270px"
              className="object-cover"
            />
          ) : (
            <Icon
              name={CATEGORY_ICON[category]}
              size={97}
              className="text-labelsVibrant-tertiary"
            />
          )}

          {/* Figma 경찰청 글자색(#106fff)은 대응하는 토큰이 없어 값을 그대로 쓴다. */}
          <span className="absolute left-5 top-5 flex h-[30px] items-center gap-1 rounded-[18px] bg-white px-3 text-caption1-semibold text-[#106fff]">
            <Image src="/list/police-emblem.webp" alt="" width={18} height={18} />
            {t("policeBadge")}
          </span>

          {imageCount > 0 && (
            <span className="absolute bottom-0 right-0 size-6 bg-black/50 text-caption1-medium text-white flex-center">
              <span className="sr-only">{t("imageCount")}</span>
              {imageCount}
            </span>
          )}
        </span>

        <span className="flex flex-col gap-2 p-5">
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

          <span className="flex flex-col gap-1.5">
            <span className="flex flex-col gap-1">
              <span className="truncate text-h3-semibold leading-6 text-layout-header-default">
                {title}
              </span>
              <span className="truncate text-body2-regular leading-5 text-layout-body-default">
                {address}
              </span>
            </span>

            <span className="flex items-center justify-between text-body2-regular leading-5 text-labelsVibrant-secondary">
              {/* TODO(수현): 경찰청 유실물 API를 옮길 때 FI-FE의 formatDate로 날짜 표기를 바꾼다. */}
              <time dateTime={createdAt}>{createdAt.replaceAll("-", ".")}</time>
              <span className="flex gap-2">
                {counts.map(({ icon, size, label, count }) => (
                  <span key={icon} className="flex items-center gap-1">
                    <Icon name={icon} size={size} className="text-labelsVibrant-quaternary" />
                    <span className="sr-only">{label}</span>
                    {count}
                  </span>
                ))}
              </span>
            </span>
          </span>
        </span>
      </Link>
    </li>
  );
};

export default PoliceListCard;
