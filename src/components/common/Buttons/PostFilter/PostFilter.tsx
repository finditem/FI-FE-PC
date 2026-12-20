import type { ButtonHTMLAttributes } from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/utils";
import Icon from "../../Icon/Icon";

/**
 * 게시글 목록에서 필터 모달을 여는 버튼입니다. Figma PostFilter의 PC 변형을 따릅니다.
 *
 * @remarks
 * - `ButtonHTMLAttributes`를 확장하므로 `onClick`, `disabled`, `aria-haspopup` 등 표준 `button` 속성과 함께 사용할 수 있습니다.
 * - 높이 48px, 모서리 10px, 글자 16px이고 아이콘은 18px입니다.
 * - 기본은 흰 바탕에 회색 테두리이고, 마우스를 올리면 회색 바탕, 누르는 동안 더 진한 회색 바탕에 흐린 글자로 바뀝니다.
 * - `count`가 1 이상이면 선택 상태로 보고, 짙은 테두리와 함께 글자 뒤에 적용한 필터 개수 배지를 붙입니다.
 * - 비활성일 때는 테두리를 지우고 회색 바탕에 흐린 글자로 보여 줍니다.
 * - 글자는 번역된 "필터"로 고정이고, 개수가 있으면 `aria-label`에 적용한 개수를 함께 읽어 줍니다.
 *
 * @author suhyeon
 */

interface PostFilterProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** 적용한 필터 개수. 1 이상이면 선택 상태와 개수 배지를 보여 줍니다. (default: 0) */
  count?: number;
}

/**
 * @example
 * ```tsx
 * <PostFilter aria-haspopup="dialog" onClick={() => setIsOpen(true)} />
 * <PostFilter count={2} onClick={() => setIsOpen(true)} />
 * ```
 */
const PostFilter = ({ count = 0, className, ...props }: PostFilterProps) => {
  const t = useTranslations("PostFilter");
  const isSelected = count > 0;

  return (
    <button
      type="button"
      {...props}
      aria-label={isSelected ? t("ariaLabelWithCount", { count }) : undefined}
      className={cn(
        // Figma는 테두리를 안쪽에 그리고 CSS는 여백 바깥에 그리므로, 좌우 여백은 Figma 값 14px에서 테두리 1px을 뺐다.
        "inline-flex h-12 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[10px] border px-[13px] text-body1-semibold transition-colors duration-150",
        isSelected
          ? "border-labelsVibrant-primary text-neutralInversed-normal-default bg-fill-neutral-strong-enteredSelected"
          : cn(
              "border-labelsVibrant-quaternary text-neutralInversed-normal-default bg-fill-neutral-normal-default",
              "enabled:hover:bg-fill-neutralInversed-normal-hover",
              "enabled:active:text-neutralInversed-normal-pressed enabled:active:bg-fill-neutralInversed-normal-pressed"
            ),
        "disabled:border-[transparent] disabled:text-neutralInversed-normal-disabled disabled:bg-fill-neutralInversed-normal-disabled",
        className
      )}
    >
      <Icon name="ListFilter" size={18} className="shrink-0" />
      {t("label")}
      {isSelected && (
        // TODO(수현): 확인 필요 - 배지 배경 #1b1b1b와 같은 토큰이 없어 임의 값으로 둔다. 가장 가까운 `flatGray-900`은 #242424다.
        <span
          aria-hidden="true"
          className="size-6 shrink-0 rounded-full bg-[#1b1b1b] text-body2-semibold text-neutralInversed-normal-enteredSelected flex-center"
        >
          {count}
        </span>
      )}
    </button>
  );
};

export default PostFilter;
