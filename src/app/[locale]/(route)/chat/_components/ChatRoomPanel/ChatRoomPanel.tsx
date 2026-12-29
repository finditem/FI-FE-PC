import type { ChatRoom } from "../../_types/ChatRoom";
import ChatInput from "../ChatInput/ChatInput";
import ChatRoomHeader from "../ChatRoomHeader/ChatRoomHeader";
import ChatRoomIntro from "../ChatRoomIntro/ChatRoomIntro";

/**
 * 채팅 목록에서 고른 채팅방을 채팅 화면 오른쪽에 그립니다. Figma `Chat detail`(1000px)을 따릅니다.
 *
 * @remarks
 * - 위에서부터 상대 프로필·게시글 헤더, 메시지 영역, 입력 줄을 쌓고, 메시지 영역만 남은 높이를 채웁니다.
 * - 아직 메시지를 옮기지 않아 메시지 영역에는 메시지가 없을 때의 안내를 보여 줍니다.
 * - 상대가 탈퇴한 채팅방이면 입력 줄을 끕니다.
 *
 * @param room - 열려 있는 채팅방 값
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <ChatRoomPanel room={room} />
 * ```
 */
const ChatRoomPanel = ({ room }: { room: ChatRoom }) => (
  <section
    aria-label={room.postInfo.title}
    className="flex h-full min-w-0 flex-1 flex-col bg-flatGray-25"
  >
    <ChatRoomHeader room={room} />
    {/* TODO(수현): 메시지 목록(FNC-036_채팅_입력_PC)을 옮길 때 메시지가 있으면 이 자리에 말풍선 목록을 그린다. */}
    <ChatRoomIntro postType={room.postInfo.postType} />
    <ChatInput isDisabled={room.contactUser.withdrawn} />
  </section>
);

export default ChatRoomPanel;
