"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { ConfirmModal, Icon, KebabMenu } from "@/components";
import { usePopoverOutsideClose } from "@/hooks";
import { useRouter } from "@/i18n/navigation";

/**
 * 채팅방 헤더 오른쪽 끝의 더보기 버튼과 메뉴입니다. Figma `FNC-036_채팅_신고하기_PC`, `채팅방나가기_PC`를 따릅니다.
 *
 * @remarks
 * - 버튼을 누르면 버튼 오른쪽 끝에 맞춰 바로 아래에 공통 `KebabMenu` small(행 52px, 글자 16px)을 엽니다. 다시 누르거나 바깥을 누르거나 Esc를 누르면 닫힙니다.
 * - '채팅방 나가기'는 `ConfirmModal`로 한 번 더 묻고, 나가기를 누르면 채팅방을 닫고 채팅 목록만 남깁니다.
 * - '채팅방 나가기' 글자색은 Figma `Accents/Red`(#ff383c)입니다. 공통 `danger`(#ff4242)와 달라 값을 그대로 씁니다.
 * - Figma 느낌표 아이콘(24px 틀)과 원 크기가 같도록 18px 원본인 `Information` 아이콘을 22px로 그립니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <ChatRoomMenu />
 * ```
 */
const ChatRoomMenu = () => {
  const t = useTranslations("ChatRoomMenu");
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isLeaveConfirmOpen, setIsLeaveConfirmOpen] = useState(false);
  const anchorRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const close = () => setIsOpen(false);
  const closeLeaveConfirm = () => setIsLeaveConfirmOpen(false);

  const openLeaveConfirm = () => {
    close();
    setIsLeaveConfirmOpen(true);
  };

  const leaveChatRoom = () => {
    closeLeaveConfirm();
    // TODO(수현): 채팅방 나가기 API(`useLeaveChatRoom`)를 옮길 때 요청이 성공한 뒤 목록으로 돌아가게 한다.
    router.replace("/chat");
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
    <div className="relative shrink-0">
      <div ref={anchorRef}>
        <button
          type="button"
          aria-label={t("open")}
          aria-expanded={isOpen}
          aria-haspopup="menu"
          onClick={() => setIsOpen((prev) => !prev)}
          className="size-10 rounded-full flex-center"
        >
          <Icon name="Information" size={22} />
        </button>
      </div>

      {isOpen && (
        <div ref={menuRef} className="absolute right-0 top-full z-20">
          <KebabMenu
            size="small"
            items={[
              // TODO(수현): 신고 모달(`design/report-modal`)과 차단 모달을 옮길 때 신고·차단 선택 시트를 연다.
              { text: t("reportBlock"), onClick: close },
              { text: t("leave"), textColor: "text-[#ff383c]", onClick: openLeaveConfirm },
            ]}
          />
        </div>
      )}

      <ConfirmModal
        title={t("leaveTitle")}
        content={t("leaveContent")}
        isOpen={isLeaveConfirmOpen}
        onClose={closeLeaveConfirm}
        onCancel={closeLeaveConfirm}
        onConfirm={leaveChatRoom}
        cancelLabel={t("leaveCancel")}
        confirmLabel={t("leaveConfirm")}
      />
    </div>
  );
};

export default ChatRoomMenu;
