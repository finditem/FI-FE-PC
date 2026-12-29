/**
 * 채팅방 메시지 하나의 값입니다. FI-FE `ChatMessage` 응답 타입을 옮기고, 화면에서만 쓰는 전송 상태(`status`)를 더했습니다.
 * 메시지 API를 옮기면 응답 타입으로 바꿉니다.
 */
export interface ChatMessage {
  messageId: number;
  /** 글 메시지면 말풍선, 사진 메시지면 사진 묶음으로 그립니다. */
  messageType: "TEXT" | "IMAGE";
  /** 보낸 사람 id. 내 id와 같으면 오른쪽에 그립니다. */
  senderId: number;
  content: string;
  /** 사진 메시지의 사진 주소. 글 메시지에서는 비어 있습니다. */
  imageUrls?: string[];
  /** ISO 8601 문자열 */
  createdAt: string;
  /** 내가 보낸 사진이 아직 올라가는 중이거나 실패했을 때만 있습니다. 서버 응답에는 없는 화면 상태입니다. */
  status?: "SENDING" | "FAILED";
}
