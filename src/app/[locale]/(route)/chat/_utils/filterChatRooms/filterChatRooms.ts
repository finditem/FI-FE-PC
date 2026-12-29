import type { ChatFilters } from "../../_types/ChatFilter";
import type { ChatRoom } from "../../_types/ChatRoom";

/** 마지막 메시지 시각(ms). 메시지가 없는 채팅방은 가장 오래된 것으로 본다. */
const sentAtTime = (room: ChatRoom) =>
  room.lastMessageSentAt ? new Date(room.lastMessageSentAt).getTime() : 0;

/**
 * 채팅 필터 값으로 채팅방 목록을 거르고 정렬합니다. 채팅 목록 API를 옮기기 전까지 mock 목록에 씁니다.
 *
 * @remarks
 * - 지역은 게시글 주소에 고른 지역 문자열이 들어 있으면 남깁니다.
 * - 발견/분실은 게시글 종류로 거르고, `ALL`이면 거르지 않습니다.
 * - 최신순·오래된 순은 마지막 메시지 시각으로 정렬합니다. 즐겨찾기·조회 수는 채팅방 값에 없어 최신순으로 둡니다.
 * - 거른 결과를 새 배열로 만들어 정렬하므로 원본 배열은 바꾸지 않습니다.
 *
 * @param rooms - 채팅방 목록
 * @param filters - 적용한 채팅 필터
 * @returns 거르고 정렬한 새 배열
 *
 * @example
 * ```ts
 * const visibleRooms = filterChatRooms(rooms, filters);
 * ```
 */
const filterChatRooms = (rooms: readonly ChatRoom[], { region, sort, type }: ChatFilters) => {
  // TODO(수현): 채팅 목록 API를 옮길 때 필터 값을 요청 쿼리로 넘기고 이 함수를 지운다.
  const filtered = rooms.filter(
    (room) =>
      (!region || room.postInfo.address.includes(region)) &&
      (type === "ALL" || room.postInfo.postType === type)
  );

  return filtered.sort((a, b) =>
    sort === "OLDEST" ? sentAtTime(a) - sentAtTime(b) : sentAtTime(b) - sentAtTime(a)
  );
};

export default filterChatRooms;
