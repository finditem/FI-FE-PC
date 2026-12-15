import { ButtonHTMLAttributes, ReactNode } from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/utils";
import Icon from "../../Icon/Icon";

/**
 * 분실물 상세 등에서 주소·지역명을 보여 주고 상세 위치로 이어지는 링크형 버튼입니다. Figma 데스크탑 버전 Location을 따릅니다.
 *
 * @remarks
 * - `ButtonHTMLAttributes`를 확장하므로 `onClick`, `disabled`, `className` 등 표준 `button` 속성과 함께 사용할 수 있습니다.
 * - 앞쪽 위치 핀은 초록색, 가운데 글자와 뒤쪽 오른쪽 화살표는 회색이며 기본·호버·누름·비활성에 따라 함께 바뀝니다.
 *
 * @author suhyeon
 */

interface LocationProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** 주소·지역명 등 버튼 가운데에 보일 콘텐츠 */
  children: ReactNode;
  /** 접근성용 `aria-label` (default: 번역된 '상세 위치 보기') */
  ariaLabel?: string;
}

/**
 * @example
 * ```tsx
 * <Location onClick={() => openMap(place)}>서울 강남구</Location>
 * ```
 */

const Location = ({ children, ariaLabel, className, ...props }: LocationProps) => {
  const t = useTranslations("Location");

  return (
    <button
      type="button"
      {...props}
      aria-label={ariaLabel ?? t("ariaLabel")}
      className={cn(
        "group flex items-center text-body2-medium",
        "text-neutral-normal-default hover:text-neutral-normal-hover active:text-neutral-normal-pressed disabled:text-neutral-normal-disabled",
        className
      )}
    >
      <Icon
        name="Location"
        size={16}
        className="text-brand-normal-default group-hover:text-brand-normal-hover group-active:text-brand-normal-pressed group-disabled:text-brand-normal-disabled"
      />
      <span className="ml-[5px]">{children}</span>
      <Icon name="ChevronRight" size={18} className="ml-1.5" />
    </button>
  );
};

export default Location;
