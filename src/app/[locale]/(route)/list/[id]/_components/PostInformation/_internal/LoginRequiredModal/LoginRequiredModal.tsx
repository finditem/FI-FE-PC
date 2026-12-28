"use client";

import { useTranslations } from "next-intl";
import { ConfirmModal } from "@/components/common";
import { useRouter } from "@/i18n/navigation";

interface LoginRequiredModalProps {
  /** 모달 열림 여부 */
  isOpen: boolean;
  /** 닫기 핸들러 (닫기 버튼, 배경 클릭, Esc) */
  onClose: () => void;
}

/**
 * 로그인하지 않은 사용자가 로그인이 필요한 기능을 눌렀을 때 띄우는 안내 모달입니다. Figma `FNC-063_공통_로그인안내` 시안을 따릅니다.
 *
 * @remarks
 * - 공통 `ConfirmModal`에 시안 문구만 넣어 그립니다.
 * - 로그인 버튼은 로그인 화면으로 이동하고, 닫기·배경 클릭·Esc는 `onClose`만 호출합니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <LoginRequiredModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
 * ```
 */
const LoginRequiredModal = ({ isOpen, onClose }: LoginRequiredModalProps) => {
  const t = useTranslations("PostInformation");
  const router = useRouter();

  return (
    <ConfirmModal
      title={t("loginRequiredTitle")}
      content={t("loginRequiredDescription")}
      isOpen={isOpen}
      onClose={onClose}
      onCancel={onClose}
      onConfirm={() => router.push("/login")}
      cancelLabel={t("loginRequiredClose")}
      confirmLabel={t("loginRequiredConfirm")}
    />
  );
};

export default LoginRequiredModal;
