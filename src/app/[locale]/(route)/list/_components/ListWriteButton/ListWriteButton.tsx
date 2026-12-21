"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { ConfirmModal, Icon } from "@/components";
import { usePopoverOutsideClose } from "@/hooks";
import { Link, useRouter } from "@/i18n/navigation";
import { cn } from "@/utils";
import { LIST_WRITE_MENU } from "../../_constants/LIST_CONST";

const MENU_ITEM_CLASS_NAME =
  "flex items-center gap-[14px] rounded-2xl p-[10px] outline-none transition-colors hover:bg-fill-neutral-strong-hover focus-visible:bg-fill-neutral-strong-hover";

/**
 * 게시글 목록 툴바의 글쓰기 버튼입니다. 누르면 버튼 아래에 분실했어요·발견했어요 글쓰기 메뉴를 엽니다.
 *
 * @remarks
 * - 메뉴는 버튼 오른쪽 끝에 맞춰 4px 아래에 열리고, 다시 누르거나 바깥을 누르거나 Esc를 누르면 닫힙니다.
 * - 버튼은 Figma 글쓰기 버튼 상태를 따릅니다. 마우스를 올리거나 누르는 동안, 메뉴가 열려 있는 동안 진한 초록(`#009e53`)이 되고,
 *   비활성이면 연한 초록 바탕(`#6ed5a7`)에 연한 글자(`#c2f1d4`)로 보입니다.
 * - 메뉴 항목에 마우스를 올리거나 키보드로 포커스하면 항목 배경이 Figma Hover 상태처럼 연한 회색(`#f5f5f5`)이 됩니다.
 * - Figma의 흰 그라데이션 테두리는 그리지 않습니다.
 * - 메뉴 아이콘은 Figma 아이콘과 모양이 같은 기존 `LostWriteBtn`, `FindWriteBtn`을 24px로 씁니다. 두 SVG는 색을 지정하지 않아 `fill-*` 클래스로 칠합니다.
 * - 발견했어요 글쓰기는 바로 이동하지 않고 경찰청 신고를 먼저 안내하는 `ConfirmModal`을 띄웁니다. 글쓰기를 눌러야 글쓰기 화면으로 이동하고, 취소·배경 클릭·Esc는 모달만 닫습니다.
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
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isFoundWarningOpen, setIsFoundWarningOpen] = useState(false);
  const anchorRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const close = () => setIsOpen(false);

  const closeFoundWarning = () => setIsFoundWarningOpen(false);

  const goToFoundWrite = () => {
    closeFoundWarning();
    close();
    router.push("/write/post?type=found");
  };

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
            "flex h-12 items-center gap-2 rounded-full pl-[18px] pr-5 text-body1-semibold text-brand-subtle-default shadow-[0_4px_8px_rgba(0,0,0,0.1)] transition-colors duration-150",
            isOpen
              ? "bg-fill-brand-strong-pressed"
              : "bg-fill-brand-strong-default enabled:hover:bg-fill-brand-strong-hover enabled:active:bg-fill-brand-strong-pressed",
            "disabled:text-brand-subtle-disabled disabled:bg-fill-brand-strong-disabled"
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
          {/* TODO(수현): 글쓰기 화면을 옮길 때 이 주소가 실제 화면으로 가는지 확인한다. */}
          {LIST_WRITE_MENU.map(({ type, icon }) => {
            const content = (
              <>
                <span className="size-[54px] shrink-0 rounded-[10px] border border-divider-default bg-fill-neutral-subtle-default flex-center">
                  <Icon name={icon} size={24} className="fill-brand-normal-default" />
                </span>
                <span className="flex flex-col gap-0.5">
                  <span className="text-body1-semibold text-neutral-normal-default">
                    {t(`${type}Title`)}
                  </span>
                  <span className="text-caption1-medium text-neutral-normal-pressed">
                    {t(`${type}Description`)}
                  </span>
                </span>
              </>
            );

            return type === "found" ? (
              <button
                key={type}
                type="button"
                role="menuitem"
                onClick={() => setIsFoundWarningOpen(true)}
                className={cn(MENU_ITEM_CLASS_NAME, "w-full text-left")}
              >
                {content}
              </button>
            ) : (
              <Link
                key={type}
                role="menuitem"
                href={`/write/post?type=${type}`}
                onClick={close}
                className={MENU_ITEM_CLASS_NAME}
              >
                {content}
              </Link>
            );
          })}
        </div>
      )}

      <ConfirmModal
        title={t("foundWarningTitle")}
        content={<span className="whitespace-pre-line">{t("foundWarningContent")}</span>}
        isOpen={isFoundWarningOpen}
        onClose={closeFoundWarning}
        onCancel={closeFoundWarning}
        onConfirm={goToFoundWrite}
        confirmLabel={t("label")}
      />
    </div>
  );
};

export default ListWriteButton;
