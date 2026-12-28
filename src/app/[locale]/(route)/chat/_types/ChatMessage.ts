/**
 * 채팅방 메시지 하나의 값입니다. FI-FE `ChatMessage` 응답 타입에서 글 메시지를 그리는 데 필요한 값만 옮겼습니다.
 * 메시지 API를 옮기면 응답 타입으로 바꾸고, 사진 메시지(`imageUrls`)도 함께 옮깁니다.
 */
export interface ChatMessage {
  messageId: number;
  /** 보낸 사람 id. 내 id와 같으면 오른쪽 초록 말풍선으로 그립니다. */
  senderId: number;
  content: string;
  /** ISO 8601 문자열 */
  createdAt: string;
}
