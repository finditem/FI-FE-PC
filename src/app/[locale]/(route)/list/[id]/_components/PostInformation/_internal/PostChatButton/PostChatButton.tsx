"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/common";
import { GuestLoginModal } from "@/components/domain";
import { useRouter } from "@/i18n/navigation";
import { MOCK_CHAT_ROOMS, MOCK_LIST_DETAIL_VIEWER } from "@/mock/data";

/**
 * 게시글 정보 맨 아래의 채팅하러 가기 버튼입니다. Figma `FNC-035_채팅_채팅시작_PC`, `FNC-036_채팅_채팅목록_PC`로 이동합니다.
 *
 * @remarks
 * - 로그인하지 않았으면 공통 `GuestLoginModal`을 띄웁니다.
 * - 내 게시글이면 채팅 목록(`/chat`)으로, 다른 사람의 게시글이면 이 게시글의 채팅방(`/chat?roomId=`)으로 이동합니다. FI-FE `PostDetailHeader`와 같은 흐름이고, PC 시안대로 문구는 둘 다 채팅하러 가기입니다.
 * - 지금은 `MOCK_LIST_DETAIL_VIEWER`의 `isLoggedIn`, `isMine`과 mock 채팅방 목록으로 흉내 냅니다. 이 게시글의 채팅방이 없으면 채팅 목록으로 이동합니다.
 *
 * @param postId - 채팅할 게시글 ID
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <PostChatButton postId={post.postId} />
 * ```
 */
const PostChatButton = ({ postId }: { postId: number }) => {
  const t = useTranslations("PostInformation");
  const router = useRouter();
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  // TODO(수현): 로그인 상태와 채팅방 생성 API를 옮길 때 mock 대신 실제 로그인 여부, 게시글의 `isMine`, 이 게시글로 만든 채팅방 ID로 이동한다.
  const startChat = () => {
    if (!MOCK_LIST_DETAIL_VIEWER.isLoggedIn) {
      setIsLoginModalOpen(true);
      return;
    }

    const room = MOCK_LIST_DETAIL_VIEWER.isMine
      ? undefined
      : MOCK_CHAT_ROOMS.find(({ postInfo }) => postInfo.postId === postId);

    router.push(room ? { pathname: "/chat", query: { roomId: room.roomId } } : "/chat");
  };

  return (
    <>
      <Button size="big" onClick={startChat} className="w-full">
        {t("startChat")}
      </Button>

      <GuestLoginModal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} />
    </>
  );
};

export default PostChatButton;
