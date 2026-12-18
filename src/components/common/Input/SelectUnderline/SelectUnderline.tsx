import { ButtonHTMLAttributes } from "react";
import { cn } from "@/utils";
import Icon from "../../Icon/Icon";
import RequiredText from "../../RequiredText/RequiredText";

/**
 * 아래 테두리만 있는 선택 버튼 공통 컴포넌트입니다. 글쓰기 화면의 카테고리처럼 팝업에서 값을 고르는 항목에 씁니다. Figma Input 섹션 Component 85(Type=Category)를 따릅니다.
 *
 * @remarks
 * - 선택 목록(팝업)은 이 컴포넌트에 없습니다. `onClick`에서 팝업을 열고, 고른 값의 이름을 `label`로 넘깁니다.
 * - `label`이 없으면 회색 `placeholder`를, 있으면 진한 글자로 `label`을 보여 줍니다.
 * - `required`이면 선택 전 안내 문구 뒤에 초록색 `*`를 붙입니다.
 * - 같은 모양의 입력칸은 `InputUnderline`을 씁니다.
 *
 * @author suhyeon
 */

interface SelectUnderlineProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** 선택한 값의 이름. 비어 있으면 `placeholder`를 보여 줍니다. */
  label?: string;
  /** 선택 전 안내 문구 (필수) */
  placeholder: string;
  /** 필수 항목 여부 (default: false) */
  required?: boolean;
}

/**
 * @example
 * ```tsx
 * <SelectUnderline
 *   label={category ? t(`category.${category}`) : undefined}
 *   placeholder={t("categoryPlaceholder")}
 *   required
 *   onClick={() => setIsCategoryPopupOpen(true)}
 * />
 * ```
 */

const SelectUnderline = ({
  label,
  placeholder,
  required = false,
  className,
  ...props
}: SelectUnderlineProps) => {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      {...props}
      className={cn(
        "flex w-full items-center justify-between gap-3 border-b border-divider-default px-5 py-6 text-left text-body1-medium",
        label ? "text-neutral-normal-default" : "text-neutral-normal-placeholder",
        className
      )}
    >
      <span className="min-w-0 truncate">
        {label || placeholder}
        {required && !label && <RequiredText />}
      </span>
      <Icon name="ChevronDown" size={24} className="shrink-0" />
    </button>
  );
};

export default SelectUnderline;
