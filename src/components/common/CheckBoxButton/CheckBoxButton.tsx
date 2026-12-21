"use client";

import { InputHTMLAttributes } from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/utils";
import Icon from "../Icon/Icon";

/**
 * 체크박스와 라벨, 오른쪽 끝 상세 보기 화살표를 한 줄로 묶은 컨트롤입니다. Figma 데스크탑 버전 Check-box Button을 따릅니다.
 *
 * @remarks
 * - 약관 동의 목록처럼 여러 항목 중 다중 선택이 필요하고, 항목마다 상세 내용을 따로 열어야 할 때 사용합니다.
 * - 체크박스와 라벨이 하나의 클릭 영역이고, 화살표는 `onDetailClick`을 넘겼을 때만 보이는 별도 버튼입니다.
 * - 글자와 화살표 색은 Figma State를 따라 기본·호버·누름·선택(Entered)·비활성으로 바뀝니다. 선택과 비활성은 `checked`, `disabled`로 정해지고 호버·누름은 CSS로 처리합니다.
 * - 비활성이면 `checked`여도 체크박스를 회색으로 그립니다.
 *
 * @author suhyeon
 */

interface CheckBoxButtonProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type" | "id" | "size"
> {
  /** `input`과 `label`을 연결하는 id */
  id: string;
  /** 체크박스 오른쪽에 표시할 라벨 */
  label: string;
  /** 체크 여부(제어 컴포넌트로 넘깁니다) */
  checked: boolean;
  /** large는 체크박스 24px·글자 16px, small은 체크박스 18px·글자 12px입니다. 높이는 둘 다 44px입니다. (default: 'large') */
  size?: "large" | "small";
  /** 상세 보기 화살표 클릭 핸들러. 넘기지 않으면 화살표를 그리지 않습니다. */
  onDetailClick?: () => void;
}

// Figma Size 변형 수치: 체크박스 크기, 체크 아이콘 높이, 라벨 글꼴.
const SIZE_STYLES = {
  large: { box: "size-6", check: "h-2", text: "text-body1-semibold" },
  small: { box: "size-[18px]", check: "h-[6px]", text: "text-caption1-semibold" },
} as const;

/**
 * @example
 * ```tsx
 * <CheckBoxButton
 *   id="privacyPolicy"
 *   label="개인정보 수집 및 이용 동의"
 *   checked={isAgreed}
 *   onChange={(e) => setIsAgreed(e.target.checked)}
 *   onDetailClick={() => openTerms("privacyPolicy")}
 * />
 * ```
 */

const CheckBoxButton = ({
  id,
  label,
  checked,
  size = "large",
  disabled,
  onDetailClick,
  className,
  ...props
}: CheckBoxButtonProps) => {
  const t = useTranslations("CheckBoxButton");
  const styles = SIZE_STYLES[size];

  // 글자와 화살표가 같은 상태 색을 쓴다. 선택과 비활성은 호버·누름보다 우선한다.
  const stateColor = disabled
    ? "text-neutral-normal-disabled"
    : checked
      ? "text-neutral-normal-enteredSelected"
      : "text-neutral-normal-default group-hover:text-neutral-normal-hover group-active:text-neutral-normal-pressed";

  return (
    <div className={cn("group flex h-11 w-full items-center justify-between", className)}>
      <label
        htmlFor={id}
        className={cn(
          "flex items-center gap-2",
          disabled ? "cursor-not-allowed" : "cursor-pointer"
        )}
      >
        <input
          id={id}
          type="checkbox"
          className="sr-only"
          checked={checked}
          disabled={disabled}
          {...props}
        />
        <span
          aria-hidden="true"
          className={cn(
            "shrink-0 rounded flex-center",
            styles.box,
            checked && !disabled ? "bg-fill-brand-normal-default" : "bg-fill-neutral-strong-pressed"
          )}
        >
          <Icon name="Check" className={styles.check} />
        </span>
        <span className={cn("select-none", styles.text, stateColor)}>{label}</span>
      </label>

      {onDetailClick && (
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-end disabled:cursor-not-allowed"
          aria-label={t("detailAriaLabel", { label })}
          disabled={disabled}
          onClick={onDetailClick}
        >
          <Icon name="ChevronRight" size={24} className={stateColor} />
        </button>
      )}
    </div>
  );
};

export default CheckBoxButton;
