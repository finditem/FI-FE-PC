import { useTranslations } from "next-intl";
import { cn } from "@/utils";
import Icon from "../Icon/Icon";

/**
 * 검색 드롭다운의 최근 검색어 한 줄입니다. Figma Input 섹션 Search box의 `최근 검색어 목록`(데스크탑)을 따릅니다.
 *
 * @remarks
 * - 시계 아이콘과 검색어를 누르면 `onSelect`, 오른쪽 X를 누르면 `onRemove`를 호출합니다.
 * - 마우스를 올리거나 키보드로 포커스하면 줄 배경이 연한 회색으로 바뀝니다.
 * - 검색어 버튼에 `data-search-dropdown-item`이 붙어 있어 `PlaceSearchDropdown`의 위·아래 방향키 이동 대상이 됩니다.
 * - 목록 안에서 쓰도록 `li`로 감싸져 있으므로 `ul`의 자식으로 둡니다.
 *
 * @author suhyeon
 */

interface RecentSearchItemProps {
  /** 최근 검색어 */
  keyword: string;
  /** 검색한 날짜. 화면에 그대로 보여 줍니다. (예: `01.01`) */
  date: string;
  /** 검색어를 눌렀을 때 실행할 함수 */
  onSelect: () => void;
  /** X를 눌렀을 때 실행할 함수 */
  onRemove: () => void;
  /** 추가 클래스 (li에 적용) */
  className?: string;
}

/**
 * @example
 * ```tsx
 * <ul>
 *   <RecentSearchItem
 *     keyword="성수노루"
 *     date="01.01"
 *     onSelect={() => search("성수노루")}
 *     onRemove={() => removeRecentSearch("성수노루")}
 *   />
 * </ul>
 * ```
 */

const RecentSearchItem = ({
  keyword,
  date,
  onSelect,
  onRemove,
  className,
}: RecentSearchItemProps) => {
  const t = useTranslations("RecentSearchItem");

  return (
    <li
      className={cn(
        "flex h-14 items-center gap-2 px-2 transition-colors",
        "has-[:hover,:focus-visible]:bg-fill-neutral-subtle-default",
        className
      )}
    >
      <button
        type="button"
        data-search-dropdown-item
        onClick={onSelect}
        className="flex min-w-0 flex-1 items-center gap-3 text-left outline-none"
      >
        <span className="size-8 shrink-0 rounded-full bg-fill-neutral-strong-default flex-center">
          <Icon name="Clock" size={20} />
        </span>
        <span className="truncate text-body1-medium text-labelsVibrant-primary">{keyword}</span>
      </button>

      <span className="shrink-0 text-body2-regular text-labelsVibrant-secondary">{date}</span>

      <button
        type="button"
        aria-label={t("removeAriaLabel", { keyword })}
        onClick={onRemove}
        className="size-6 shrink-0 text-labelsVibrant-primary flex-center"
      >
        <Icon name="XSecond" size={20} />
      </button>
    </li>
  );
};

export default RecentSearchItem;
