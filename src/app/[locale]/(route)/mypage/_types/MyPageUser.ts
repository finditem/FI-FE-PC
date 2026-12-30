/** 마이페이지 사이드 패널에 보여 주는 내 정보 */
export interface MyPageUser {
  nickname: string;
  email: string;
  /** 프로필 사진 주소. 없으면 기본 프로필 아이콘을 그립니다. */
  profileImageUrl: string | null;
  /** 찾길 온도 (0~99) */
  temperature: number;
}
