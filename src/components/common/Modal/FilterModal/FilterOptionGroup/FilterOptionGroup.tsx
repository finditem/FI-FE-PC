import { useId } from "react";
import Filter from "../../../Buttons/Filter/Filter";
import { cn } from "@/utils";

interface FilterOptionGroupProps<T extends string> {
  /** 섹션 제목 */
  title: string;
  /** 선택지 값과 화면에 보일 라벨 */
  options: { value: T; label: string }[];
  /** 지금 고른 값 */
  value: T;
  onChange: (value: T) => void;
  /** 칩 묶음에 덧붙일 클래스. Figma가 줄바꿈 너비를 따로 정한 섹션에서 너비를 넘깁니다. */
  optionsClassName?: string;
}

/**
 * 공통 `FilterModal` 안에 넣는 선택지 섹션(카테고리, 찾음 여부, 정렬 등)입니다. 제목 아래에 회색 칩을 늘어놓고 하나만 고르게 합니다.
 *
 * @remarks
 * - 칩은 공통 `Filter`의 `variant="filled"`, `size="small"`을 씁니다. 고른 칩은 짙은 회색 바탕에 흰 글씨입니다.
 * - 칩이 모달 너비를 넘으면 다음 줄로 넘어갑니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <FilterOptionGroup
 *   title={t("field.sort")}
 *   options={LIST_FILTER_SORTS.map((value) => ({ value, label: t(`sort.${value}`) }))}
 *   value={filters.sort}
 *   onChange={(sort) => setFilters((prev) => ({ ...prev, sort }))}
 * />
 * ```
 */
const FilterOptionGroup = <T extends string>({
  title,
  options,
  value,
  onChange,
  optionsClassName,
}: FilterOptionGroupProps<T>) => {
  const titleId = useId();

  return (
    <section className="flex flex-col gap-3">
      <h3 id={titleId} className="text-body1-semibold text-layout-body-default">
        {title}
      </h3>
      <div
        role="group"
        aria-labelledby={titleId}
        className={cn("flex flex-wrap gap-2", optionsClassName)}
      >
        {options.map((option) => (
          <Filter
            key={option.value}
            variant="filled"
            size="small"
            ariaLabel={option.label}
            onSelected={option.value === value}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </Filter>
        ))}
      </div>
    </section>
  );
};

export default FilterOptionGroup;
