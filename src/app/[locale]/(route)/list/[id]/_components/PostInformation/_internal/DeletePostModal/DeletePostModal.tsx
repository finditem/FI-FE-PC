"use client";

import { useTranslations } from "next-intl";
import { ConfirmModal } from "@/components/common";
import { useToast } from "@/context/ToastContext";
import { useRouter } from "@/i18n/navigation";
import { MOCK_LIST_DETAIL_VIEWER } from "@/mock/data";

// TODO(수현): 게시글 삭제 API(`DELETE /posts/{id}`)를 옮길 때 FI-FE `useDeleteDetailPost`처럼 실제 요청으로 바꾼다.
const requestDeletePost = async () => {
  if (MOCK_LIST_DETAIL_VIEWER.shouldDeleteFail) {
    throw new Error("mock delete failure");
  }
};

interface DeletePostModalProps {
  /** 모달 열림 여부 */
  isOpen: boolean;
  /** 닫기 핸들러 (취소, 배경 클릭, Esc, 삭제 요청 뒤) */
  onClose: () => void;
}

/**
 * 내 게시글을 삭제할지 묻는 모달입니다. Figma `FNC-027_게시글_삭제_PC`, `삭제_완료`, `삭제_실패`를 따릅니다.
 *
 * @remarks
 * - 공통 `ConfirmModal`에 시안 문구를 넣어 그립니다.
 * - 삭제하기를 누르면 모달을 닫고, 성공하면 완료 토스트를 띄운 뒤 게시글 목록으로 이동합니다. 실패하면 상세 화면에 남아 실패 토스트를 띄웁니다.
 * - 지금은 `MOCK_LIST_DETAIL_VIEWER.shouldDeleteFail`로 실패를 흉내 냅니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <DeletePostModal isOpen={isDeleteOpen} onClose={() => setIsDeleteOpen(false)} />
 * ```
 */
const DeletePostModal = ({ isOpen, onClose }: DeletePostModalProps) => {
  const t = useTranslations("PostInformation");
  const { addToast } = useToast();
  const router = useRouter();

  const deletePost = async () => {
    onClose();
    try {
      await requestDeletePost();
      addToast(t("deleteSuccess"), "success");
      router.replace("/list");
    } catch {
      addToast(t("deleteError"), "error");
    }
  };

  return (
    <ConfirmModal
      title={t("deleteConfirmTitle")}
      content={t("deleteConfirmDescription")}
      isOpen={isOpen}
      onClose={onClose}
      onCancel={onClose}
      onConfirm={deletePost}
      cancelLabel={t("deleteConfirmCancel")}
      confirmLabel={t("deleteConfirmSubmit")}
    />
  );
};

export default DeletePostModal;
