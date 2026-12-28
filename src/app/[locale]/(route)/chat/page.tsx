import { MOCK_CHAT_ROOMS } from "@/mock/data";
import { ChatListPanel, ChatRoomEmpty } from "./_components";

export default function Page() {
  // TODO(수현): 채팅 목록 API(`useChatList`)와 소켓을 옮길 때 mock 대신 응답으로 그린다.
  return (
    <div className="flex h-full">
      <ChatListPanel rooms={MOCK_CHAT_ROOMS} />
      <ChatRoomEmpty />
    </div>
  );
}
