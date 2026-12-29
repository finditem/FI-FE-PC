"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { KebabMenu, KebabMenuButton } from "@/components/common";
import type { KebabMenuItem } from "@/components/common";
import { usePopoverOutsideClose } from "@/hooks";

interface CommentMenuProps {
  /** 위에서 아래 순으로 그릴 메뉴 항목. 항목을 누르면 메뉴를 먼저 닫고 `onClick`을 호출합니다. 비어 있으면 버튼만 그립니다. */
  items: KebabMenuItem[];
}

/**
 * 댓글·답글 오른쪽의 케밥 버튼과 누르면 여는 메뉴입니다. Figma `FNC-034_댓글_메뉴_타사용자_PC`, `FNC-034_댓글_메뉴_내댓글_PC`를 따릅니다.
 *
 * @remarks
 * - 공통 `KebabMenu` Small 크기로 `items`를 그리고, 시안대로 버튼 4px 아래에 오른쪽 끝을 맞춰 띄웁니다. 메뉴 너비는 175px보다 좁아지지 않습니다.
 * - 버튼을 다시 누르거나, 메뉴 밖을 누르거나, Esc를 누르면 닫힙니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <CommentMenu items={[{ text: t("deleteComment"), icon: { name: "Trash01" }, onClick: remove }]} />
 * ```
 */
const CommentMenu = ({ items }: CommentMenuProps) => {
  const t = useTranslations("CommentList");
  const [isOpen, setIsOpen] = useState(false);
  const anchorRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const close = () => setIsOpen(false);

  usePopoverOutsideClose(isOpen, anchorRef, menuRef, close);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const selectAndClose = (action?: () => void) => () => {
    close();
    action?.();
  };

  const hasItems = items.length > 0;

  return (
    <div className="relative shrink-0 self-start">
      <div ref={anchorRef} className="flex">
        <KebabMenuButton
          size="small"
          ariaLabel={t("menuAriaLabel")}
          aria-expanded={hasItems ? isOpen : undefined}
          aria-haspopup={hasItems ? "menu" : undefined}
          onClick={() => hasItems && setIsOpen((prev) => !prev)}
        />
      </div>

      {isOpen && (
        <div ref={menuRef} className="absolute right-0 top-full z-20 mt-1">
          <KebabMenu
            size="small"
            className="min-w-[175px]"
            items={items.map((item) => ({ ...item, onClick: selectAndClose(item.onClick) }))}
          />
        </div>
      )}
    </div>
  );
};

export default CommentMenu;
