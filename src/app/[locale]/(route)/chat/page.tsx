import { MOCK_CHAT_ROOMS } from "@/mock/data";
import { ChatListPanel, ChatRoomEmpty, ChatRoomPanel } from "./_components";

interface PageProps {
  searchParams: Promise<{ mock?: string; roomId?: string }>;
}

export default async function Page({ searchParams }: PageProps) {
  // TODO(수현): 채팅 목록 API(`useChatList`)와 소켓을 옮길 때 mock 대신 응답으로 그리고, 상태를 고르는 `mock` 쿼리를 지운다.
  const { mock, roomId } = await searchParams;
  const isLoading = mock === "loading";
  const isError = mock === "error";
  const rooms = mock ? [] : MOCK_CHAT_ROOMS;
  // TODO(수현): 채팅방 API(`useGetChatRoom`)를 옮길 때 목록 값 대신 채팅방 응답으로 그린다.
  const selectedRoom = rooms.find((room) => String(room.roomId) === roomId);

  return (
    <div className="flex h-full">
      <ChatListPanel
        rooms={rooms}
        isLoading={isLoading}
        isError={isError}
        selectedRoomId={selectedRoom?.roomId}
      />
      {selectedRoom ? (
        <ChatRoomPanel room={selectedRoom} />
      ) : (
        <ChatRoomEmpty isGuideVisible={!isLoading && rooms.length > 0} />
      )}
    </div>
  );
}
