import type { ButtonHTMLAttributes } from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/utils";
import Icon from "../../Icon/Icon";

/**
 * 게시글 목록에서 필터 모달을 여는 버튼입니다. Figma PostFilter를 따릅니다.
 *
 * @remarks
 * - `ButtonHTMLAttributes`를 확장하므로 `onClick`, `disabled`, `aria-haspopup` 등 표준 `button` 속성과 함께 사용할 수 있습니다.
 * - 크기는 Figma의 PC(높이 48px, 모서리 10px, 글자 16px)와 Mobile(높이 36px, 둥근 칩, 글자 14px)을 `device`로 고릅니다. 아이콘은 둘 다 18px입니다.
 * - 기본은 흰 바탕에 회색 테두리이고, 마우스를 올리면 회색 바탕, 누르는 동안 더 진한 회색 바탕에 흐린 글자로 바뀝니다.
 * - `count`가 1 이상이면 선택 상태로 보고, 짙은 테두리와 함께 글자 뒤에 적용한 필터 개수 배지를 붙입니다.
 * - 비활성일 때 PC는 테두리를 지우고 Mobile은 회색 테두리를 남깁니다. Figma 두 변형이 서로 달라 시안대로 나눴습니다.
 * - 글자는 번역된 "필터"로 고정이고, 개수가 있으면 `aria-label`에 적용한 개수를 함께 읽어 줍니다.
 *
 * @author suhyeon
 */

interface PostFilterProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** 버튼 크기. pc는 높이 48px, mobile은 높이 36px 칩입니다. (default: 'pc') */
  device?: "pc" | "mobile";
  /** 적용한 필터 개수. 1 이상이면 선택 상태와 개수 배지를 보여 줍니다. (default: 0) */
  count?: number;
}

// Figma는 테두리를 안쪽에 그리고 CSS는 여백 바깥에 그리므로, 좌우 여백은 Figma 값 14px에서 테두리 1px을 뺐다.
const DEVICE_STYLES = {
  pc: {
    base: "h-12 rounded-[10px] text-body1-semibold",
    disabled: "disabled:border-[transparent]",
    badge: "size-6 text-body2-semibold",
  },
  mobile: {
    base: "h-9 rounded-full text-body2-semibold",
    disabled: "disabled:border-labelsVibrant-quaternary",
    badge: "size-5 text-caption1-semibold",
  },
} as const;

/**
 * @example
 * ```tsx
 * <PostFilter aria-haspopup="dialog" onClick={() => setIsOpen(true)} />
 * <PostFilter device="mobile" count={2} onClick={() => setIsOpen(true)} />
 * ```
 */
const PostFilter = ({ device = "pc", count = 0, className, ...props }: PostFilterProps) => {
  const t = useTranslations("PostFilter");
  const isSelected = count > 0;
  const deviceStyle = DEVICE_STYLES[device];

  return (
    <button
      type="button"
      {...props}
      aria-label={isSelected ? t("ariaLabelWithCount", { count }) : undefined}
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap border px-[13px] transition-colors duration-150",
        deviceStyle.base,
        isSelected
          ? "border-labelsVibrant-primary text-neutralInversed-normal-default bg-fill-neutral-strong-enteredSelected"
          : cn(
              "border-labelsVibrant-quaternary text-neutralInversed-normal-default bg-fill-neutral-normal-default",
              "enabled:hover:bg-fill-neutral-strong-hover",
              "enabled:active:text-neutralInversed-normal-pressed enabled:active:bg-fill-neutral-strong-pressed"
            ),
        "disabled:text-neutralInversed-normal-disabled disabled:bg-fill-neutral-strong-disabled",
        deviceStyle.disabled,
        className
      )}
    >
      <Icon name="ListFilter" size={18} className="shrink-0" />
      {t("label")}
      {isSelected && (
        // TODO(수현): 확인 필요 - 배지 배경 #1b1b1b와 같은 토큰이 없어 임의 값으로 둔다. 가장 가까운 `flatGray-900`은 #242424다.
        <span
          aria-hidden="true"
          className={cn(
            "shrink-0 rounded-full bg-[#1b1b1b] text-neutralInversed-normal-enteredSelected flex-center",
            deviceStyle.badge
          )}
        >
          {count}
        </span>
      )}
    </button>
  );
};

export default PostFilter;
