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
 * - 탭 상태는 Figma `Lost Posts Tab`을 따릅니다. 고르지 않은 탭은 마우스를 올리거나 키보드로 포커스하면 반투명 흰 배경과 진한 글자(hover), 누르는 동안 회색 배경(pressed)이 됩니다.
 * - 게시글 수가 0인 탭은 연한 회색 글자의 disabled로 그리고 링크를 걸지 않습니다. 지금 보고 있는 탭은 0이어도 고른 모양을 유지합니다.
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
            const disabled = !active && counts[type] === 0;
            const tabClassName = cn(
              // 브라우저 글꼴 렌더링이 Figma보다 1px 위에 그려져 pt-px로 글자 위치를 맞춘다.
              "group relative flex h-12 w-[100px] items-center gap-1 rounded-t-md pl-[18px] pt-px outline-none transition-colors",
              active && "bg-white shadow-[0_12px_16px_rgba(0,0,0,0.15)]",
              !active && !disabled && "active:bg-fill-neutral-normal-pressed"
            );
            const content = (
              <>
                {/* hover 배경(흰색 50%). `bg-fill-*`는 투명도 표기를 받지 못해 흰 겹을 덮고 겹의 불투명도를 50%로 올린다. 누르는 동안은 pressed 회색이 보이도록 겹을 숨긴다. */}
                {!active && !disabled && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-t-md opacity-0 transition-opacity bg-fill-neutral-normal-hover group-hover:opacity-50 group-focus-visible:opacity-50 group-active:opacity-0"
                  />
                )}
                <span
                  className={cn(
                    "relative text-h3-semibold font-bold",
                    active && "text-labelsVibrant-primary",
                    disabled && "text-labelsVibrant-quaternary",
                    !active &&
                      !disabled &&
                      "text-labelsVibrant-secondary group-hover:text-labelsVibrant-primary group-focus-visible:text-labelsVibrant-primary group-active:text-labelsVibrant-primary"
                  )}
                >
                  {t(`tab.${type}`)}
                </span>
                <span
                  className={cn(
                    "relative text-body1-medium",
                    active && "text-flatGreen-500",
                    disabled && "text-labelsVibrant-quaternary",
                    !active &&
                      !disabled &&
                      "text-labelsVibrant-tertiary group-hover:text-labelsVibrant-secondary group-focus-visible:text-labelsVibrant-secondary group-active:text-labelsVibrant-secondary"
                  )}
                >
                  <span className="sr-only">{t("countLabel")}</span>
                  {counts[type]}
                </span>
              </>
            );

            if (disabled) {
              return (
                <span key={type} aria-disabled="true" className={tabClassName}>
                  {content}
                </span>
              );
            }

            return (
              <Link
                key={type}
                href={buildListHref({ ...query, type, page: 1 })}
                aria-current={active ? "page" : undefined}
                className={tabClassName}
              >
                {content}
              </Link>
            );
          })}
        </nav>
      </div>
    </section>
  );
};

export default ListBanner;
