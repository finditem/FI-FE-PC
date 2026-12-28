"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/common";
import LoginRequiredModal from "../LoginRequiredModal/LoginRequiredModal";

/**
 * 게시글 정보 맨 아래의 채팅하러 가기 버튼입니다.
 *
 * @remarks
 * - 누르면 로그인이 필요하다는 `LoginRequiredModal`을 띄웁니다.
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
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  return (
    <>
      {/* TODO(수현): 로그인 상태를 옮길 때 로그인한 사용자는 모달 없이 이 게시글의 채팅방으로 이동하게 한다. */}
      <Button size="big" onClick={() => setIsLoginModalOpen(true)} className="w-full">
        {t("startChat")}
      </Button>

      <LoginRequiredModal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} />
    </>
  );
};

export default PostChatButton;
