/** 차단한 사용자 한 명의 값입니다. 차단 목록 API를 연결하면 응답 타입으로 바꿉니다. */
export interface BlockedUser {
  userId: number;
  nickname: string;
  /** 프로필 사진. 없으면 기본 프로필 아이콘을 보여 줍니다. */
  profileImageUrl: string | null;
}
