import { cn } from "@/utils";
import Icon from "../Icon/Icon";

/**
 * 검색 드롭다운의 주소·장소 검색 결과 한 줄입니다. Figma Input 섹션 Search box의 `장소 검색 드롭다운`(데스크탑) 결과 줄을 따릅니다.
 *
 * @remarks
 * - `type="address"`는 돋보기 아이콘, `type="place"`는 가게 아이콘을 왼쪽 원 안에 그립니다.
 * - `address`가 있으면 제목 아래 회색으로 한 줄 더 보여 줍니다. 장소 결과의 주소를 넣을 때 씁니다.
 * - `distance`가 있으면 오른쪽에 초록색으로 보여 줍니다. (예: `성수역 220m`)
 * - 마우스를 올리거나 키보드로 포커스하면 줄 배경과 아이콘 원이 연한 초록색으로 바뀝니다.
 * - 버튼에 `data-search-dropdown-item`이 붙어 있어 `PlaceSearchDropdown`의 위·아래 방향키 이동 대상이 됩니다.
 * - 목록 안에서 쓰도록 `li`로 감싸져 있으므로 `ul`의 자식으로 둡니다.
 *
 * @author suhyeon
 */

interface SearchResultItemProps {
  /** 결과 종류. 왼쪽 아이콘을 정합니다. */
  type: "address" | "place";
  /** 주소 또는 장소 이름 */
  title: string;
  /** 제목 아래에 보여 줄 주소 */
  address?: string;
  /** 오른쪽에 보여 줄 거리 안내 */
  distance?: string;
  /** 결과를 눌렀을 때 실행할 함수 */
  onSelect: () => void;
  /** 추가 클래스 (li에 적용) */
  className?: string;
}

/**
 * @example
 * ```tsx
 * <ul>
 *   <SearchResultItem
 *     type="place"
 *     title="성수노루"
 *     address="서울 성동구 아차산로 지하 100"
 *     distance="성수역 220m"
 *     onSelect={() => selectPlace(place)}
 *   />
 * </ul>
 * ```
 */

const SearchResultItem = ({
  type,
  title,
  address,
  distance,
  onSelect,
  className,
}: SearchResultItemProps) => {
  return (
    <li className={className}>
      <button
        type="button"
        data-search-dropdown-item
        onClick={onSelect}
        className={cn(
          "group flex h-16 w-full items-center gap-3 rounded-[10px] px-3 text-left outline-none transition-colors",
          "hover:bg-fill-brand-subtle-default_2 focus-visible:bg-fill-brand-subtle-default_2"
        )}
      >
        <span className="size-8 shrink-0 rounded-full text-brand-strong-default transition-colors bg-fill-brand-subtle-default_2 flex-center group-hover:bg-fill-brand-subtle-default group-focus-visible:bg-fill-brand-subtle-default">
          <Icon name={type === "address" ? "Search" : "PlaceStore"} size={20} />
        </span>

        <span className="flex min-w-0 flex-1 flex-col">
          <span className="truncate text-body1-medium text-labelsVibrant-primary">{title}</span>
          {address && (
            <span className="truncate text-caption1-regular text-labelsVibrant-secondary">
              {address}
            </span>
          )}
        </span>

        {distance && (
          <span className="shrink-0 text-body2-regular text-brand-strong-default">{distance}</span>
        )}
      </button>
    </li>
  );
};

export default SearchResultItem;
