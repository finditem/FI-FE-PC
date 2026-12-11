import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Icon } from "@/components";
import { cn } from "@/utils";
import buildListHref from "../../_utils/buildListHref/buildListHref";
import getPaginationItems from "../../_utils/getPaginationItems/getPaginationItems";
import type { ListQuery } from "../../_utils/parseListQuery/parseListQuery";

const CELL_STYLE = "size-12 rounded-lg flex-center";

interface ListPaginationProps {
  /** 현재 탭, 칩, 페이지. 페이지 링크는 탭과 칩을 그대로 둡니다. */
  query: ListQuery;
  totalPages: number;
}

/**
 * 게시글 목록 아래 페이지네이션입니다. 이전·다음 화살표와 페이지 번호를 `?page` 링크로 보여 줍니다.
 *
 * @remarks
 * - 첫 페이지에서는 이전 화살표를, 마지막 페이지에서는 다음 화살표를 흐리게 그리고 누를 수 없게 합니다.
 * - 번호가 많으면 `getPaginationItems` 규칙대로 말줄임으로 줄입니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <ListPagination query={query} totalPages={10} />
 * ```
 */
const ListPagination = ({ query, totalPages }: ListPaginationProps) => {
  const t = useTranslations("ListPagination");
  const { page } = query;

  const arrows = [
    { key: "prev", target: page - 1, disabled: page <= 1, className: "" },
    { key: "next", target: page + 1, disabled: page >= totalPages, className: "rotate-180" },
  ] as const;

  const renderArrow = ({ key, target, disabled, className }: (typeof arrows)[number]) => {
    const icon = <Icon name="PaginationChevron" size={20} className={className} />;

    return disabled ? (
      <span
        key={key}
        aria-disabled={true}
        aria-label={t(key)}
        className={cn(CELL_STYLE, "text-neutral-normal-disabled")}
      >
        {icon}
      </span>
    ) : (
      <Link
        key={key}
        href={buildListHref({ ...query, page: target })}
        aria-label={t(key)}
        className={cn(CELL_STYLE, "text-neutral-normal-default")}
      >
        {icon}
      </Link>
    );
  };

  return (
    <nav aria-label={t("ariaLabel")} className="flex justify-center">
      {renderArrow(arrows[0])}
      {getPaginationItems(page, totalPages).map((item, index) =>
        item === "ellipsis" ? (
          <span key={`ellipsis-${index}`} aria-hidden={true} className={CELL_STYLE}>
            <Icon
              name="PaginationDots"
              width={15}
              height={3}
              className="text-neutral-normal-default"
            />
          </span>
        ) : (
          <Link
            key={item}
            href={buildListHref({ ...query, page: item })}
            aria-current={item === page ? "page" : undefined}
            aria-label={t("page", { page: item })}
            className={cn(
              CELL_STYLE,
              "text-labelsVibrant-primary",
              item === page
                ? "text-body2-semibold bg-fill-neutral-strong-default"
                : "text-body2-regular"
            )}
          >
            {item}
          </Link>
        )
      )}
      {renderArrow(arrows[1])}
    </nav>
  );
};

export default ListPagination;
