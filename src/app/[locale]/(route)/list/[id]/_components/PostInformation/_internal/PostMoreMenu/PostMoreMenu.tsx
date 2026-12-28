"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { KebabMenu, KebabMenuButton } from "@/components/common";
import { usePopoverOutsideClose } from "@/hooks";

// TODO(수현): 확인 필요 - Figma 메뉴 글자색 `Accents/Red`(#ff383c)는 Tailwind 설정에 연결된 토큰이 없어 값을 그대로 쓴다.
const MENU_TEXT_COLOR = "text-[#ff383c]";

interface PostMoreMenuProps {
  /** 더보기 버튼에 붙일 클래스 (칸 크기 등) */
  buttonClassName: string;
  /** 작성자 신고하기를 눌렀을 때 호출합니다. 메뉴는 먼저 닫힙니다. */
  onReport: () => void;
  /** 작성자 차단하기를 눌렀을 때 호출합니다. 메뉴는 먼저 닫힙니다. */
  onBlock: () => void;
}

/**
 * 다른 사람의 게시글에서 더보기 버튼을 누르면 여는 메뉴입니다. Figma `FNC-029_게시글_상세조회_타인 더보기_PC`를 따릅니다.
 *
 * @remarks
 * - 공통 `KebabMenu` Small 크기로 작성자 신고하기, 작성자 차단하기를 그리고, 더보기 버튼 바로 아래에 오른쪽 끝을 맞춰 띄웁니다.
 * - 더보기 버튼을 다시 누르거나, 메뉴 밖을 누르거나, Esc를 누르면 닫힙니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <PostMoreMenu buttonClassName="size-[50px]" onReport={openReport} onBlock={openBlock} />
 * ```
 */
const PostMoreMenu = ({ buttonClassName, onReport, onBlock }: PostMoreMenuProps) => {
  const t = useTranslations("PostInformation");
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

  const selectAndClose = (action: () => void) => () => {
    close();
    action();
  };

  return (
    <div className="relative">
      <div ref={anchorRef}>
        <KebabMenuButton
          ariaLabel={t("menuAriaLabel")}
          aria-expanded={isOpen}
          aria-haspopup="menu"
          onClick={() => setIsOpen((prev) => !prev)}
          className={buttonClassName}
        />
      </div>

      {isOpen && (
        <div ref={menuRef} className="absolute right-0 top-full z-20">
          <KebabMenu
            size="small"
            items={[
              {
                text: t("reportAuthor"),
                icon: { name: "UserReport" },
                textColor: MENU_TEXT_COLOR,
                onClick: selectAndClose(onReport),
              },
              {
                text: t("blockAuthor"),
                icon: { name: "UserBlock" },
                textColor: MENU_TEXT_COLOR,
                onClick: selectAndClose(onBlock),
              },
            ]}
          />
        </div>
      )}
    </div>
  );
};

export default PostMoreMenu;
