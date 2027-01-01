"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { ConfirmModal, Icon, KebabMenu, ReportModal } from "@/components";
import type { KebabMenuItem } from "@/components";
import { usePopoverOutsideClose } from "@/hooks";
import { useRouter } from "@/i18n/navigation";

/**
 * 채팅방 헤더 오른쪽 끝의 더보기 버튼과 메뉴입니다. Figma `FNC-036_채팅_신고하기_PC`, `채팅방나가기_PC`, `FNC-046_신고차단_신고_PC`를 따릅니다.
 *
 * @remarks
 * - 버튼을 누르면 버튼 오른쪽 끝에 맞춰 바로 아래에 공통 `KebabMenu`를 엽니다. 다시 누르거나 바깥을 누르거나 Esc를 누르면 닫힙니다.
 * - 상대 게시글이면 Figma `FNC-036_채팅_신고하기_PC`처럼 글자만 있는 small(행 52px, 글자 16px) 메뉴를,
 *   내 게시글이면 `FNC-039_채팅_찾음완료_PC`처럼 아이콘이 있는 medium(행 57px, 글자 18px) 메뉴에 '분실물 찾기 완료'를 더해 엽니다.
 * - '분실물 찾기 완료'를 누르면 후기를 남길지 묻는 모달을 열고, 메뉴에서 그 항목을 뺍니다. 모달의 '후기 남기기'를 누르면 후기 작성 화면(`/write/review/[roomId]`)으로 옮깁니다. 모달의 48px 그림은 공통 `ConfirmModal` 아이콘(20px 원형)과 달라 제목 위에 직접 그립니다.
 * - '차단, 신고하기'를 누르면 공통 `ReportModal`을 채팅방 신고(`CHAT`)로 엽니다. 신고가 접수되면 모달이 '신고가 접수되었어요' 토스트를 띄웁니다.
 * - '채팅방 나가기'는 `ConfirmModal`로 한 번 더 묻고, 나가기를 누르면 채팅방을 닫고 채팅 목록만 남깁니다.
 * - '채팅방 나가기' 글자색은 Figma `Accents/Red`(#ff383c)입니다. 공통 `danger`(#ff4242)와 달라 값을 그대로 씁니다.
 * - 더보기 버튼 아이콘은 Figma `icon/alert-circle`(24px)을 내려받은 `AlertCircle`입니다.
 *
 * @param roomId - 신고하거나 후기를 남길 채팅방 ID
 * @param canMarkFound - 내 게시글이라 찾기 완료로 바꿀 수 있는지 여부 (default: false)
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <ChatRoomMenu roomId={room.roomId} />
 * <ChatRoomMenu roomId={room.roomId} canMarkFound />
 * ```
 */
const ChatRoomMenu = ({
  roomId,
  canMarkFound = false,
}: {
  roomId: number;
  canMarkFound?: boolean;
}) => {
  const t = useTranslations("ChatRoomMenu");
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isLeaveConfirmOpen, setIsLeaveConfirmOpen] = useState(false);
  const [isReviewPromptOpen, setIsReviewPromptOpen] = useState(false);
  const [isReportOpen, setIsReportOpen] = useState(false);
  const [isFound, setIsFound] = useState(false);
  const isOwnPostMenu = canMarkFound && !isFound;
  const anchorRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const close = () => setIsOpen(false);
  const closeLeaveConfirm = () => setIsLeaveConfirmOpen(false);

  const openReport = () => {
    close();
    setIsReportOpen(true);
  };

  const openLeaveConfirm = () => {
    close();
    setIsLeaveConfirmOpen(true);
  };

  const markFound = () => {
    close();
    // TODO(수현): 찾기 완료 API(`usePostFindCompletion`)를 옮길 때 요청이 성공한 뒤 후기 모달을 연다.
    setIsFound(true);
    setIsReviewPromptOpen(true);
  };

  const closeReviewPrompt = () => setIsReviewPromptOpen(false);

  const goToReview = () => {
    closeReviewPrompt();
    router.push(`/write/review/${roomId}`);
  };

  const menuItems: KebabMenuItem[] = isOwnPostMenu
    ? [
        {
          text: t("markFound"),
          icon: { name: "CheckBroken" },
          textColor: "text-brand-strongUseThis-default",
          onClick: markFound,
        },
        { text: t("reportBlock"), icon: { name: "ChatReport" }, danger: true, onClick: openReport },
        {
          text: t("leave"),
          icon: { name: "Logout" },
          textColor: "text-[#ff383c]",
          onClick: openLeaveConfirm,
        },
      ]
    : [
        { text: t("reportBlock"), onClick: openReport },
        { text: t("leave"), textColor: "text-[#ff383c]", onClick: openLeaveConfirm },
      ];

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
          <Icon name="AlertCircle" size={24} />
        </button>
      </div>

      {isOpen && (
        <div ref={menuRef} className="absolute right-0 top-full z-20">
          <KebabMenu size={isOwnPostMenu ? "medium" : "small"} items={menuItems} />
        </div>
      )}

      <ReportModal
        isOpen={isReportOpen}
        onClose={() => setIsReportOpen(false)}
        targetType="CHAT"
        targetId={roomId}
      />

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

      <ConfirmModal
        title={
          <span className="gap-4 flex-col-center">
            <Icon name="Good" size={48} />
            {t("reviewTitle")}
          </span>
        }
        content={t("reviewContent")}
        isOpen={isReviewPromptOpen}
        onClose={closeReviewPrompt}
        onCancel={closeReviewPrompt}
        onConfirm={goToReview}
        cancelLabel={t("reviewLater")}
        confirmLabel={t("reviewWrite")}
      />
    </div>
  );
};

export default ChatRoomMenu;
