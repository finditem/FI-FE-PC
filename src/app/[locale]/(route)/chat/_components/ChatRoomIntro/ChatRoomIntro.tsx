import { useTranslations } from "next-intl";
import { Icon } from "@/components";
import type { ChatRoom } from "../../_types/ChatRoom";

/** 게시글 종류별 안내 아이콘. 분실물은 주황, 발견물은 파랑 말풍선이다. */
const INTRO_ICON = {
  LOST: "ChatLost",
  FOUND: "ChatFind",
} as const;

/**
 * 아직 주고받은 메시지가 없는 채팅방 가운데에 보여 주는 안내입니다. FI-FE `EmptyChatRoom`을 옮겼습니다.
 *
 * @remarks
 * - 분실물 게시글이면 주운 사람에게 주인에게 연락해 보라고, 발견물 게시글이면 내 물건인지 확인해 보라고 안내합니다.
 * - 문구는 FI-FE와 달리 Figma PC 시안의 '습득자에게'를 따릅니다.
 * - 메시지 영역을 채우도록 `flex-1`로 늘어나고, 그 가운데에 아이콘(80px)과 두 줄 문구를 그립니다.
 *
 * @param postType - 채팅방이 걸린 게시글 종류
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <ChatRoomIntro postType="LOST" />
 * ```
 */
const ChatRoomIntro = ({ postType }: { postType: ChatRoom["postInfo"]["postType"] }) => {
  const t = useTranslations("ChatRoomIntro");

  return (
    <div className="flex-1 gap-2 flex-col-center">
      <Icon name={INTRO_ICON[postType]} size={80} />
      <p className="whitespace-pre-line text-center text-body2-regular text-layout-body-default">
        {t(postType)}
      </p>
    </div>
  );
};

export default ChatRoomIntro;
