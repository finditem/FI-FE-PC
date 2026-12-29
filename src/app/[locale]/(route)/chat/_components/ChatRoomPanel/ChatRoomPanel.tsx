import type { ChatMessage } from "../../_types/ChatMessage";
import type { ChatRoom } from "../../_types/ChatRoom";
import ChatInput from "../ChatInput/ChatInput";
import ChatMessageList from "../ChatMessageList/ChatMessageList";
import ChatRoomHeader from "../ChatRoomHeader/ChatRoomHeader";
import ChatRoomIntro from "../ChatRoomIntro/ChatRoomIntro";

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
 * - 상대가 탈퇴한 채팅방이면 입력 줄을 끕니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <ChatRoomPanel room={room} messages={messages} myUserId={myUserId} />
 * ```
 */
const ChatRoomPanel = ({ room, messages, myUserId }: ChatRoomPanelProps) => (
  <section
    aria-label={room.postInfo.title}
    className="flex h-full min-w-0 flex-1 flex-col bg-flatGray-25"
  >
    <ChatRoomHeader room={room} />
    {messages.length > 0 ? (
      <ChatMessageList messages={messages} myUserId={myUserId} />
    ) : (
      <ChatRoomIntro postType={room.postInfo.postType} />
    )}
    <ChatInput isDisabled={room.contactUser.withdrawn} />
  </section>
);

export default ChatRoomPanel;
