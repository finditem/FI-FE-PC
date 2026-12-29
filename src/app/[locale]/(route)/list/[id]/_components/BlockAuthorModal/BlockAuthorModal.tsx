"use client";

import { useTranslations } from "next-intl";
import { ConfirmModal } from "@/components/common";
import { useToast } from "@/context/ToastContext";
import { MOCK_LIST_DETAIL_VIEWER } from "@/mock/data";

// TODO(수현): 차단 API(`POST /users/{id}/block`)를 옮길 때 실제 요청으로 바꾸고, 본인·없는 회원·이미 차단(400·404·409) 토스트를 FI-FE `useBlock`처럼 나눈다.
const requestBlockAuthor = async () => {
  if (MOCK_LIST_DETAIL_VIEWER.shouldBlockFail) {
    throw new Error("mock block failure");
  }
};

interface BlockAuthorModalProps {
  /** 모달 열림 여부 */
  isOpen: boolean;
  /** 닫기 핸들러 (취소, 배경 클릭, Esc, 차단 요청 뒤) */
  onClose: () => void;
}

/**
 * 게시글이나 댓글 작성자를 차단할지 묻는 모달입니다. Figma `FNC-047_신고차단_차단·차단성공·차단실패_PC`를 따릅니다.
 *
 * @remarks
 * - 공통 `ConfirmModal`에 시안 문구를 넣어 그립니다. 게시글 더보기 메뉴와 댓글 메뉴에서 함께 씁니다.
 * - 차단하기를 누르면 모달을 닫고, 결과를 성공·실패 토스트로 알립니다.
 * - 지금은 `MOCK_LIST_DETAIL_VIEWER.shouldBlockFail`로 실패를 흉내 냅니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <BlockAuthorModal isOpen={isBlockOpen} onClose={() => setIsBlockOpen(false)} />
 * ```
 */
const BlockAuthorModal = ({ isOpen, onClose }: BlockAuthorModalProps) => {
  const t = useTranslations("PostInformation");
  const { addToast } = useToast();

  const block = async () => {
    onClose();
    try {
      await requestBlockAuthor();
      addToast(t("blockSuccess"), "success");
    } catch {
      addToast(t("blockError"), "error");
    }
  };

  return (
    <ConfirmModal
      title={t("blockConfirmTitle")}
      content={t("blockConfirmDescription")}
      isOpen={isOpen}
      onClose={onClose}
      onCancel={onClose}
      onConfirm={block}
      cancelLabel={t("blockConfirmCancel")}
      confirmLabel={t("blockConfirmSubmit")}
    />
  );
};

export default BlockAuthorModal;
