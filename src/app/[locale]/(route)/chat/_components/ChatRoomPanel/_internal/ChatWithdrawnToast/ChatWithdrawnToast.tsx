"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { useToast } from "@/context/ToastContext";

/**
 * 상대가 탈퇴한 채팅방을 열 때 경고 토스트를 한 번 띄웁니다. 화면에는 아무것도 그리지 않습니다.
 *
 * @remarks
 * - FI-FE 채팅방처럼 "알 수 없는 사용자이거나 탈퇴한 회원이에요"를 warning 토스트로 띄웁니다. Figma `FNC-036_채팅_상대방이 나간 채팅방_PC` 토스트를 따릅니다.
 * - 다른 채팅방을 열 때 다시 띄우도록 쓰는 쪽에서 `key`에 채팅방 id를 넘깁니다.
 * - 개발 모드의 Strict Mode가 effect를 두 번 돌려도 토스트가 하나만 뜨도록 띄운 여부를 기억합니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * {room.contactUser.withdrawn && <ChatWithdrawnToast key={room.roomId} />}
 * ```
 */
const ChatWithdrawnToast = () => {
  const t = useTranslations("ChatRoomPanel");
  const { addToast } = useToast();
  const hasShownRef = useRef(false);

  useEffect(() => {
    if (hasShownRef.current) return;
    hasShownRef.current = true;
    addToast(t("withdrawnToast"), "warning");
  }, [addToast, t]);

  return null;
};

export default ChatWithdrawnToast;
