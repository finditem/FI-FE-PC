import type { CategoryType } from "@/types/CategoryTypes";

/** 마지막 메시지 종류입니다. 사진이면 목록에 메시지 대신 '사진'을 보여 줍니다. */
export type ChatMessageType = "TEXT" | "IMAGE";

/**
 * 채팅 목록 한 줄의 채팅방 값입니다. FI-FE `ChatRoom` 응답 타입을 따르며, 목록과 채팅방 헤더에서 쓰지 않는 게시글 필드는 아직 옮기지 않았습니다.
 * 채팅 API를 옮기면 응답 타입으로 바꿉니다.
 */
export interface ChatRoom {
  roomId: number;
  contactUser: {
    userId: number;
    nickname: string;
    /** 비어 있으면 기본 프로필 아이콘을 보여 줍니다. */
    profileImageUrl: string | null;
    /** 탈퇴한 회원이면 닉네임 대신 '탈퇴한 회원'을 보여 줍니다. */
    withdrawn: boolean;
    /** 상대가 채팅방을 나갔으면 메시지 아래에 '상대방이 채팅방을 나갔습니다.'를 보여 줍니다. */
    hasLeft: boolean;
  };
  postInfo: {
    postId: number;
    /** 채팅방이 걸린 게시글이 분실물인지 발견물인지. 발견/분실 필터에 씁니다. */
    postType: "LOST" | "FOUND";
    /** 채팅방 헤더의 게시글 줄에 보여 줍니다. */
    title: string;
    category: CategoryType;
    address: string;
    /** 비어 있으면 카테고리 타일을 보여 줍니다. */
    thumbnailUrl: string | null;
    /** 내가 쓴 게시글이면 채팅방 메뉴에 '분실물 찾기 완료'를 보여 줍니다. */
    isMine: boolean;
    /** 찾는 중이면 `SEARCHING`, 작성자가 찾았음으로 바꾸면 `FOUND`입니다. `FOUND`면 채팅방 헤더에 '되찾음' 칩을 붙입니다. */
    postStatus: "SEARCHING" | "FOUND";
  };
  messageType: ChatMessageType | null;
  lastMessage: string | null;
  /** ISO 8601 문자열 */
  lastMessageSentAt: string | null;
  unreadCount: number;
}
