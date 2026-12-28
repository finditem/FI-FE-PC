"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Button, ConfirmModal } from "@/components/common";
import { useRouter } from "@/i18n/navigation";

/**
 * 게시글 정보 맨 아래의 채팅하러 가기 버튼입니다.
 *
 * @remarks
 * - 누르면 Figma `FNC-063_공통_로그인안내` 시안대로 로그인이 필요하다는 `ConfirmModal`을 띄웁니다.
 * - 모달의 로그인 버튼은 로그인 화면으로 이동하고, 닫기·배경 클릭·Esc는 모달만 닫습니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <PostChatButton />
 * ```
 */
const PostChatButton = () => {
  const t = useTranslations("PostInformation");
  const router = useRouter();
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  const close = () => setIsLoginModalOpen(false);

  return (
    <>
      {/* TODO(수현): 로그인 상태를 옮길 때 로그인한 사용자는 모달 없이 이 게시글의 채팅방으로 이동하게 한다. */}
      <Button size="big" onClick={() => setIsLoginModalOpen(true)} className="w-full">
        {t("startChat")}
      </Button>

      <ConfirmModal
        title={t("loginRequiredTitle")}
        content={t("loginRequiredDescription")}
        isOpen={isLoginModalOpen}
        onClose={close}
        onCancel={close}
        onConfirm={() => router.push("/login")}
        cancelLabel={t("loginRequiredClose")}
        confirmLabel={t("loginRequiredConfirm")}
      />
    </>
  );
};

export default PostChatButton;
