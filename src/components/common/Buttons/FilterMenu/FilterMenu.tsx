"use client";

import { ReactNode, useEffect, useRef, useState } from "react";
import { usePopoverOutsideClose } from "@/hooks";
import { cn } from "@/utils";
import Filter from "../Filter/Filter";
import KebabMenu from "../KebabMenu/KebabMenu";

/**
 * 필터 칩과, 누르면 칩 아래에 열리는 선택 메뉴를 묶은 컴포넌트입니다. 정렬이나 처리 상태처럼 하나를 바로 고르는 필터에 씁니다.
 *
 * @remarks
 * - 칩은 `Filter` Small `filled`, 메뉴는 `KebabMenu` Small입니다. 여러 조건을 모아 적용하는 필터는 `FilterModal`을 씁니다.
 * - 칩을 다시 누르거나, 메뉴 밖을 누르거나, Esc를 누르면 닫힙니다. 항목을 고르거나 Esc로 닫으면 키보드 초점이 칩으로 돌아갑니다.
 * - 메뉴 위치, 글자 정렬, 글자색은 시안이 화면마다 달라 `menuClassName`, `optionAlign`, `optionTextColor`로 받습니다.
 *
 * @author jikwon
 */

interface FilterMenuProps<T extends string | null> {
  /** 칩에 보여 줄 문구 */
  children: ReactNode;
  /** 접근성용 라벨. 실제 `aria-label`은 `{값} 필터` 형식입니다. */
  ariaLabel: string;
  /** 위에서 아래 순으로 그릴 선택지 */
  options: { value: T; label: string }[];
  /** 고른 선택지의 값을 받습니다. 메뉴를 닫은 뒤 호출합니다. */
  onChange: (value: T) => void;
  /** 칩을 짙은 선택 모양으로 그릴지 여부. 넘기지 않으면 메뉴가 열려 있는 동안만 선택 모양입니다. */
  isSelected?: boolean;
  /** 칩에 더할 클래스 (최소 너비 등) */
  className?: string;
  /** 칩을 기준으로 한 메뉴의 가로 위치와 위쪽 간격 (default: 'left-0 mt-2') */
  menuClassName?: string;
  /** 선택지 글자 정렬 (default: 'center') */
  optionAlign?: "center" | "start";
  /** 선택지 글자색 클래스 (default: `KebabMenu`의 기본 글자색) */
  optionTextColor?: string;
}

/**
 * @example
 * ```tsx
 * <FilterMenu
 *   ariaLabel={t(`sort.${sort}`)}
 *   options={SORTS.map((value) => ({ value, label: t(`sort.${value}`) }))}
 *   onChange={setSort}
 *   isSelected={sort !== "LATEST"}
 * >
 *   {t(`sort.${sort}`)}
 * </FilterMenu>
 * ```
 */
const FilterMenu = <T extends string | null>({
  children,
  ariaLabel,
  options,
  onChange,
  isSelected,
  className,
  menuClassName = "left-0 mt-2",
  optionAlign,
  optionTextColor,
}: FilterMenuProps<T>) => {
  const [isOpen, setIsOpen] = useState(false);
  const anchorRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  usePopoverOutsideClose(isOpen, anchorRef, menuRef, () => setIsOpen(false));

  const closeAndFocusChip = () => {
    setIsOpen(false);
    anchorRef.current?.querySelector("button")?.focus();
  };

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;

      setIsOpen(false);
      anchorRef.current?.querySelector("button")?.focus();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <div className="relative w-fit">
      <div ref={anchorRef} className="flex">
        <Filter
          size="small"
          variant="filled"
          icon={{ name: "CaretDown" }}
          iconPosition="trailing"
          ariaLabel={ariaLabel}
          aria-haspopup="menu"
          aria-expanded={isOpen}
          onSelected={isSelected ?? isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
          className={className}
        >
          {children}
        </Filter>
      </div>

      {isOpen && (
        <div ref={menuRef} className={cn("absolute top-full z-20", menuClassName)}>
          <KebabMenu
            size="small"
            align={optionAlign}
            items={options.map(({ value, label }) => ({
              text: label,
              textColor: optionTextColor,
              onClick: () => {
                closeAndFocusChip();
                onChange(value);
              },
            }))}
          />
        </div>
      )}
    </div>
  );
};

export default FilterMenu;
