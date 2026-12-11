import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Icon } from "@/components";
import { cn } from "@/utils";
import { LIST_SCOPES } from "../../_constants/LIST_CONST";
import buildListHref from "../../_utils/buildListHref/buildListHref";
import type { ListQuery } from "../../_utils/parseListQuery/parseListQuery";

/**
 * 게시글 목록의 전체·우리동네·경찰청 칩입니다. 칩을 누르면 `?scope` 쿼리를 바꾸고 1페이지로 돌아갑니다.
 *
 * @remarks
 * - 고른 칩은 어두운 배경에 흰 글씨, 나머지는 흰 배경에 회색 테두리로 그립니다.
 * - 테두리는 안쪽 outline으로 그려 칩 크기가 Figma와 같게 합니다.
 *
 * @param query - 현재 탭, 칩, 페이지
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <ListScopeChips query={query} />
 * ```
 */
const ListScopeChips = ({ query }: { query: ListQuery }) => {
  const t = useTranslations("ListScopeChips");

  return (
    <nav aria-label={t("ariaLabel")} className="flex gap-3">
      {LIST_SCOPES.map(({ value, icon, iconHeight }) => {
        const active = value === query.scope;

        return (
          <Link
            key={value}
            href={buildListHref({ ...query, scope: value, page: 1 })}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex h-10 items-center gap-1.5 rounded-full px-3.5 text-body1-semibold",
              active
                ? "text-white bg-fill-neutralInversed-normal-enteredSelected"
                : "bg-white text-neutral-normal-default outline outline-1 -outline-offset-1 outline-labelsVibrant-quaternary"
            )}
          >
            <Icon name={icon} width={18} height={iconHeight} />
            {t(value)}
          </Link>
        );
      })}
    </nav>
  );
};

export default ListScopeChips;
