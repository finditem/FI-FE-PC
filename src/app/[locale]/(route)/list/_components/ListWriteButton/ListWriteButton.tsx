"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Icon } from "@/components";
import { usePopoverOutsideClose } from "@/hooks";
import { Link } from "@/i18n/navigation";
import { cn } from "@/utils";
import { LIST_WRITE_MENU } from "../../_constants/LIST_CONST";

/**
 * 게시글 목록 툴바의 글쓰기 버튼입니다. 누르면 버튼 아래에 분실했어요·발견했어요 글쓰기 메뉴를 엽니다.
 *
 * @remarks
 * - 메뉴는 버튼 오른쪽 끝에 맞춰 4px 아래에 열리고, 다시 누르거나 바깥을 누르거나 Esc를 누르면 닫힙니다.
 * - 메뉴가 열려 있는 동안 버튼은 눌린 초록(`#009e53`)으로 보입니다.
 * - 버튼 테두리는 Figma의 흰 그라데이션 선(모서리 100%, 가운데 30%)을 `border-box` 배경으로 그립니다.
 * - 메뉴 아이콘은 Figma 아이콘과 모양이 같은 기존 `LostWriteBtn`, `FindWriteBtn`을 24px로 씁니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <ListWriteButton />
 * ```
 */
const ListWriteButton = () => {
  const t = useTranslations("ListWriteButton");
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

  return (
    <div className="relative">
      <div ref={anchorRef}>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-haspopup="menu"
          onClick={() => setIsOpen((prev) => !prev)}
          className={cn(
            "flex h-12 items-center gap-2 rounded-full border border-[transparent] pl-[17px] pr-[19px] text-body1-semibold text-brand-subtle-default shadow-[0_4px_8px_rgba(0,0,0,0.1)]",
            isOpen
              ? "[background:linear-gradient(#009e53,#009e53)_padding-box,linear-gradient(135deg,#fff,rgba(255,255,255,0.3)_57%,#fff)_border-box]"
              : "[background:linear-gradient(#00b76e,#00b76e)_padding-box,linear-gradient(135deg,#fff,rgba(255,255,255,0.3)_57%,#fff)_border-box]"
          )}
        >
          <Icon name="ListWrite" size={20} />
          {t("label")}
        </button>
      </div>

      {isOpen && (
        <div
          ref={menuRef}
          role="menu"
          className="absolute right-0 top-[calc(100%+4px)] z-20 w-[300px] rounded-2xl p-[10px] shadow-[0_0_12px_rgba(0,0,0,0.04)] bg-fill-neutral-normal-default"
        >
          {/* TODO(수현): 글쓰기 화면을 옮길 때 이 주소가 실제 화면으로 가는지 확인하고, 발견했어요는 FI-FE `FindWarningModal`(경찰청 신고 안내)을 먼저 띄운다. */}
          {LIST_WRITE_MENU.map(({ type, icon }) => (
            <Link
              key={type}
              role="menuitem"
              href={`/write/post?type=${type}`}
              onClick={close}
              className="flex items-center gap-[14px] rounded-2xl p-[10px]"
            >
              <span className="size-[54px] shrink-0 rounded-[10px] border border-divider-default bg-fill-neutral-subtle-default flex-center">
                {/* TODO(수현): 확인 필요 - 아이콘 색 rgba(30,184,123,0.7)은 `fill.brand.normal.default`에만 있어 글자색 클래스가 없다. `fg.brand`에는 같은 값이 없어 임의 값으로 둔다. */}
                <Icon name={icon} size={24} className="text-[rgba(30,184,123,0.7)]" />
              </span>
              <span className="flex flex-col gap-0.5">
                <span className="text-body1-semibold text-neutral-normal-default">
                  {t(`${type}Title`)}
                </span>
                <span className="text-caption1-medium text-neutral-normal-disabled">
                  {t(`${type}Description`)}
                </span>
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default ListWriteButton;
