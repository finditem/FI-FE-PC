"use client";

import { useTranslations } from "next-intl";
import { ConfirmModal } from "@/components/common";
import { useRouter } from "@/i18n/navigation";

/**
 * 로그인하지 않은 사용자가 로그인이 필요한 기능을 눌렀을 때 띄우는 안내 모달입니다. Figma `FNC-063_공통_로그인안내` 시안과 FI-FE `GuestLoginModal`을 따릅니다.
 *
 * @remarks
 * - 채팅, 즐겨찾기, 신고·차단, 댓글 작성 등 여러 곳에서 함께 쓰므로 문구는 특정 기능에 묶이지 않습니다.
 * - 공통 `ConfirmModal`에 시안 문구만 넣어 그립니다.
 * - 로그인 버튼은 로그인 화면으로 이동하고, 닫기·배경 클릭·Esc는 `onClose`만 호출합니다.
 *
 * @author jikwon
 * @author suhyeon (PC)
 */

interface GuestLoginModalProps {
  /** 모달 열림 여부 */
  isOpen: boolean;
  /** 닫기 핸들러 (닫기 버튼, 배경 클릭, Esc) */
  onClose: () => void;
}

/**
 * @example
 * ```tsx
 * <GuestLoginModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
 * ```
 */

const GuestLoginModal = ({ isOpen, onClose }: GuestLoginModalProps) => {
  const t = useTranslations("GuestLoginModal");
  const router = useRouter();

  return (
    <ConfirmModal
      title={t("title")}
      content={t("description")}
      isOpen={isOpen}
      onClose={onClose}
      onCancel={onClose}
      onConfirm={() => router.push("/login")}
      cancelLabel={t("close")}
      confirmLabel={t("login")}
    />
  );
};

export default GuestLoginModal;
