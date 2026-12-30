"use client";

import { cn } from "@/utils";

/**
 * 고른 탭 아래에 초록 막대가 그려지는 밑줄 탭입니다. Figma `Tab Menu`(22595:182530)를 따릅니다.
 *
 * @remarks
 * - 탭 너비는 전체 너비를 똑같이 나눈 값이고, 탭 사이는 4px입니다. Figma 마이페이지 화면의 전체 너비는 390px이라 기본값으로 둡니다.
 * - 고른 값은 부모가 갖습니다. 탭에 맞는 내용은 부모가 `role="tabpanel"` 요소에 그립니다.
 * - `cn`이 겹치는 클래스를 정리하지 않으므로 너비는 `className` 대신 `widthClassName`으로 바꿉니다.
 *
 * @author jikwon
 */

interface UnderlineTabsProps<T extends string> {
  /** 탭 목록. `label`에는 번역된 문구를 넘깁니다. */
  tabs: readonly { value: T; label: string }[];
  /** 고른 탭의 값 */
  value: T;
  /** 탭을 눌렀을 때 그 탭의 값을 넘깁니다. */
  onChange: (value: T) => void;
  /** 탭 목록을 설명하는 접근성 라벨 */
  ariaLabel: string;
  /** 탭 목록 너비 클래스 (default: 'w-[390px]') */
  widthClassName?: string;
  /** 바깥 여백 등 배치용 클래스 */
  className?: string;
}

/**
 * @example
 * ```tsx
 * <UnderlineTabs
 *   tabs={[
 *     { value: "received", label: t("received") },
 *     { value: "sent", label: t("sent") },
 *   ]}
 *   value={tab}
 *   onChange={setTab}
 *   ariaLabel={t("tabListLabel")}
 * />
 * ```
 */
const UnderlineTabs = <T extends string>({
  tabs,
  value,
  onChange,
  ariaLabel,
  widthClassName = "w-[390px]",
  className,
}: UnderlineTabsProps<T>) => (
  <div
    role="tablist"
    aria-label={ariaLabel}
    className={cn(
      // 회색 밑줄은 탭 뒤에 깔아, 고른 탭의 초록 막대가 그 위를 덮게 한다.
      "relative flex h-[60px] gap-1 before:absolute before:inset-x-0 before:bottom-0 before:h-px before:bg-labelsVibrant-quaternary",
      widthClassName,
      className
    )}
  >
    {tabs.map((tab) => {
      const isSelected = tab.value === value;

      return (
        <button
          key={tab.value}
          type="button"
          role="tab"
          aria-selected={isSelected}
          onClick={() => onChange(tab.value)}
          className={cn(
            "relative min-w-0 flex-1 whitespace-nowrap text-h3-semibold transition-colors duration-150",
            isSelected
              ? "font-bold text-brand-strongUseThis-default after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-fg-brand-strong-default"
              : "text-system-unselected"
          )}
        >
          {tab.label}
        </button>
      );
    })}
  </div>
);

export default UnderlineTabs;
