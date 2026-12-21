import { ButtonHTMLAttributes } from "react";
import { cn } from "@/utils";
import Icon from "../Icon/Icon";

/**
 * 신고 사유 선택처럼 여러 항목 중 하나를 고르는 드롭다운의 선택 상자(트리거)입니다. Figma 데스크탑 버전 Dropdown을 따릅니다.
 *
 * @remarks
 * - 시안에 옵션 목록이 없어 트리거만 그립니다. 옵션 목록은 사용하는 화면에서 `isOpen`일 때 이 버튼 아래에 띄웁니다.
 * - `value`가 없으면 회색 `placeholder`를, 있으면 검은 글자로 `value`를 보여 줍니다(Figma Selected).
 * - 열려 있거나 누르는 동안에는 테두리·글자가 연한 회색이 되고 화살표가 위를 향합니다(Figma Pressed). 호버 시 테두리가 진해지고 글자가 검게 바뀝니다.
 * - `ButtonHTMLAttributes`를 확장하므로 `onClick`, `disabled` 등 표준 `button` 속성과 함께 사용할 수 있습니다.
 *
 * @author suhyeon
 */

interface DropdownProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "value"> {
  /** 선택한 항목이 없을 때 보일 안내 문구 */
  placeholder: string;
  /** 선택한 항목의 표시 문구 */
  value?: string;
  /** 옵션 목록이 열려 있는지 여부 (default: false) */
  isOpen?: boolean;
}

/**
 * @example
 * ```tsx
 * <Dropdown
 *   placeholder="신고 사유를 선택해 주세요."
 *   value={selectedReason?.label}
 *   isOpen={isOpen}
 *   onClick={() => setIsOpen((prev) => !prev)}
 * />
 * ```
 */

const Dropdown = ({ placeholder, value, isOpen = false, className, ...props }: DropdownProps) => {
  const hasValue = Boolean(value);

  return (
    <button
      type="button"
      aria-haspopup="listbox"
      aria-expanded={isOpen}
      {...props}
      className={cn(
        // Figma는 테두리를 안쪽에 그리므로 여백에서 테두리 1px을 뺐다(높이 60px).
        "flex w-full items-center justify-between gap-2 rounded-[10px] border px-[19px] py-[17px] text-left text-body1-medium",
        "disabled:border-neutral-normal-disabled disabled:text-neutral-normal-disabled",
        isOpen
          ? "border-neutral-normal-pressed text-neutral-normal-pressed"
          : cn(
              hasValue
                ? "border-neutral-normal-enteredSelected text-neutral-normal-enteredSelected"
                : "border-divider-default text-neutral-normal-placeholder",
              "enabled:hover:border-neutral-normal-hover enabled:hover:text-neutral-normal-hover",
              "enabled:active:border-neutral-normal-pressed enabled:active:text-neutral-normal-pressed"
            ),
        className
      )}
    >
      <span className="truncate">{value || placeholder}</span>
      <Icon
        name="ChevronDown"
        size={24}
        className={cn("shrink-0 transition-transform", isOpen && "rotate-180")}
      />
    </button>
  );
};

export default Dropdown;
