"use client";

import { FocusEvent, useEffect, useRef, useState } from "react";
import { usePopoverOutsideClose } from "@/hooks";
import KebabMenu, { KebabMenuItem } from "../KebabMenu/KebabMenu";
import KebabMenuButton from "../KebabMenuButton/KebabMenuButton";

/**
 * 더보기 버튼과, 누르면 버튼 아래에 열리는 `KebabMenu`를 묶은 컴포넌트입니다.
 *
 * @remarks
 * - 메뉴는 `KebabMenu` Small 크기이고, 오른쪽 끝을 버튼에 맞춥니다. 버튼과의 간격은 화면마다 달라 `menuClassName`의 위쪽 여백으로 정합니다.
 * - 버튼을 다시 누르거나, 메뉴 밖을 누르거나, Esc를 누르거나, Tab으로 메뉴를 벗어나면 닫힙니다.
 * - 항목을 고르거나 Esc로 닫으면 포커스가 더보기 버튼으로 돌아갑니다. 항목의 `onClick`은 메뉴를 닫은 뒤 호출합니다.
 *
 * @author jikwon
 */

interface KebabMenuPopoverProps {
  /** 위에서 아래 순으로 그릴 메뉴 항목 */
  items: KebabMenuItem[];
  /** 더보기 버튼의 접근성 라벨 (default: 번역된 '더보기 메뉴') */
  ariaLabel?: string;
  /** 더보기 버튼 크기 (default: 'large') */
  size?: "large" | "small";
  /** 더보기 버튼의 점 방향 (default: 'DetailMenu', 세로 점) */
  icon?: "DetailMenu" | "DotHorizontal";
  /** 메뉴에 더할 클래스 (버튼과의 간격, 최소 너비) */
  menuClassName?: string;
}

/**
 * @example
 * ```tsx
 * <KebabMenuPopover
 *   items={[{ text: t("report"), danger: true, onClick: openReport }]}
 *   menuClassName="mt-3"
 * />
 * ```
 */
const KebabMenuPopover = ({
  items,
  ariaLabel,
  size,
  icon,
  menuClassName,
}: KebabMenuPopoverProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const anchorRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const close = () => setIsOpen(false);
  const focusButton = () => anchorRef.current?.querySelector("button")?.focus();

  usePopoverOutsideClose(isOpen, anchorRef, menuRef, close);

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

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    const nextFocused = event.relatedTarget;

    if (nextFocused && !event.currentTarget.contains(nextFocused)) close();
  };

  const selectItem = (item: KebabMenuItem) => {
    close();
    focusButton();
    item.onClick?.();
  };

  return (
    <div className="relative flex shrink-0" onBlur={handleBlur}>
      <div ref={anchorRef} className="flex">
        <KebabMenuButton
          ariaLabel={ariaLabel}
          size={size}
          icon={icon}
          aria-expanded={isOpen}
          aria-haspopup="menu"
          onClick={() => setIsOpen((prev) => !prev)}
        />
      </div>

      {isOpen && (
        <div ref={menuRef} className="absolute right-0 top-full z-20">
          <KebabMenu
            size="small"
            className={menuClassName}
            items={items.map((item) => ({ ...item, onClick: () => selectItem(item) }))}
          />
        </div>
      )}
    </div>
  );
};

export default KebabMenuPopover;
