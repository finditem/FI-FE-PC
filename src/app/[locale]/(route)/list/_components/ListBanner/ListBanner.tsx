import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Icon } from "@/components";
import { cn } from "@/utils";
import { LIST_TYPES } from "../../_constants/LIST_CONST";
import buildListHref from "../../_utils/buildListHref/buildListHref";
import type { ListQuery } from "../../_utils/parseListQuery/parseListQuery";
import type { ListType } from "../../_types/ListPost";

interface ListBannerProps {
  /** 현재 탭, 칩, 페이지. 탭을 바꿀 때 칩은 그대로 두고 페이지는 1로 돌립니다. */
  query: ListQuery;
  /** 탭 옆에 보여 줄 게시글 수 */
  counts: Record<ListType, number>;
}

/**
 * 게시글 목록 페이지 위쪽 배너입니다. 찾길·경찰민원24 뱃지, 제목, 부제, 일러스트와 분실/발견 탭을 보여 줍니다.
 *
 * @remarks
 * - 탭은 `?type` 쿼리를 바꾸는 링크라 서버 컴포넌트로 그립니다.
 * - 일러스트는 Figma에서 배너 아래로 넘치는 부분이 잘려 있어, 배너에 `overflow-hidden`을 두고 잘린 이미지를 그대로 씁니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <ListBanner query={query} counts={{ lost: 128, found: 128 }} />
 * ```
 */
const ListBanner = ({ query, counts }: ListBannerProps) => {
  const t = useTranslations("ListBanner");

  return (
    // Figma 배너 그라데이션(#e1f2eb → #daf7ed)과 부제 색(#849d95)은 대응하는 토큰이 없어 값을 그대로 쓴다.
    <section className="h-[220px] overflow-hidden bg-gradient-to-b from-[#e1f2eb] to-[#daf7ed]">
      <div className="relative mx-auto flex h-full w-[1136px] flex-col justify-between pt-7">
        <Image
          src="/list/banner-illust.webp"
          alt=""
          width={371}
          height={220}
          priority
          className="absolute left-[773px] top-0 h-[220px] w-[370.5px] max-w-none"
        />

        <div className="relative flex flex-col gap-1">
          <div className="flex flex-col gap-3">
            <p className="flex h-9 w-fit items-center gap-1.5 rounded-full px-5 bg-fill-neutral-subtle-default">
              <Icon name="HeaderLogo" width={40} height={18} title={t("logoAlt")} />
              <Icon name="ListPlus" size={14} className="text-neutral-normal-default" />
              <span className="flex h-6 w-[77px] items-start">
                <Image
                  src="/list/police24-logo.webp"
                  alt={t("police24Alt")}
                  width={77}
                  height={21}
                />
              </span>
            </p>
            <h1 className="text-title3-bold text-labelsVibrant-primary">{t("title")}</h1>
          </div>
          <p className="text-body1-medium text-[#849d95]">{t("subtitle")}</p>
        </div>

        <nav aria-label={t("tabAriaLabel")} className="relative flex">
          {LIST_TYPES.map((type) => {
            const active = type === query.type;

            return (
              <Link
                key={type}
                href={buildListHref({ ...query, type, page: 1 })}
                aria-current={active ? "page" : undefined}
                className={cn(
                  // 브라우저 글꼴 렌더링이 Figma보다 1px 위에 그려져 pt-px로 글자 위치를 맞춘다.
                  "flex h-12 w-[100px] items-center gap-1 rounded-t-md pl-[18px] pt-px",
                  active && "bg-white shadow-[0_12px_16px_rgba(0,0,0,0.15)]"
                )}
              >
                <span
                  className={cn(
                    "text-h3-semibold font-bold",
                    active ? "text-labelsVibrant-primary" : "text-labelsVibrant-secondary"
                  )}
                >
                  {t(`tab.${type}`)}
                </span>
                <span
                  className={cn(
                    "text-body1-medium",
                    active ? "text-flatGreen-500" : "text-labelsVibrant-tertiary"
                  )}
                >
                  <span className="sr-only">{t("countLabel")}</span>
                  {counts[type]}
                </span>
              </Link>
            );
          })}
        </nav>
      </div>
    </section>
  );
};

export default ListBanner;
