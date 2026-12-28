import { useTranslations } from "next-intl";
import type { ChatMessage } from "../../_types/ChatMessage";
import type { ChatRoom } from "../../_types/ChatRoom";
import ChatInput from "../ChatInput/ChatInput";
import ChatMessageList from "../ChatMessageList/ChatMessageList";
import ChatRoomHeader from "../ChatRoomHeader/ChatRoomHeader";
import ChatRoomIntro from "../ChatRoomIntro/ChatRoomIntro";
import ChatWithdrawnToast from "./_internal/ChatWithdrawnToast/ChatWithdrawnToast";

interface ChatRoomPanelProps {
  /** 열려 있는 채팅방 값 */
  room: ChatRoom;
  /** 오래된 것부터 정렬된 메시지 목록 */
  messages: readonly ChatMessage[];
  /** 내 사용자 id */
  myUserId: number;
}

/**
 * 채팅 목록에서 고른 채팅방을 채팅 화면 오른쪽에 그립니다. Figma `Chat detail`(1000px)을 따릅니다.
 *
 * @remarks
 * - 위에서부터 상대 프로필·게시글 헤더, 메시지 영역, 입력 줄을 쌓고, 메시지 영역만 남은 높이를 채웁니다.
 * - 메시지가 있으면 메시지 목록을, 없으면 게시글 종류에 맞는 안내를 메시지 영역에 그립니다.
 * - 상대가 탈퇴한 채팅방이면 마지막 메시지 아래에 '상대방이 탈퇴한 회원입니다.'를 띄우고, 입력 줄을 끄고, 들어올 때 경고 토스트를 띄웁니다.
 * - 상대가 채팅방을 나갔으면 마지막 메시지 아래에 '상대방이 채팅방을 나갔습니다.'를 띄웁니다. Figma처럼 입력 줄은 그대로 둡니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <ChatRoomPanel room={room} messages={messages} myUserId={myUserId} />
 * ```
 */
const ChatRoomPanel = ({ room, messages, myUserId }: ChatRoomPanelProps) => {
  const t = useTranslations("ChatRoomPanel");
  const { withdrawn, hasLeft } = room.contactUser;
  const endNotice = withdrawn ? t("withdrawnNotice") : hasLeft ? t("leftNotice") : undefined;

  return (
    <section
      aria-label={room.postInfo.title}
      className="flex h-full min-w-0 flex-1 flex-col bg-flatGray-25"
    >
      <ChatRoomHeader room={room} />
      {messages.length > 0 ? (
        <ChatMessageList messages={messages} myUserId={myUserId} endNotice={endNotice} />
      ) : (
        <ChatRoomIntro postType={room.postInfo.postType} />
      )}
      <ChatInput isDisabled={withdrawn} />
      {withdrawn && <ChatWithdrawnToast key={room.roomId} />}
    </section>
  );
};

export default ChatRoomPanel;
