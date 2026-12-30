/** 마이페이지 사이드 패널에 보여 주는 내 정보 */
export interface MyPageUser {
  /** 프로필 카드에 굵게 보여 주는 이름 */
  nickname: string;
  /** 닉네임 아래에 보여 주는 로그인 이메일 */
  email: string;
  /** 프로필 사진 주소. 없으면 기본 프로필 아이콘을 그립니다. */
  profileImageUrl: string | null;
  /** 찾길 온도 (0~99) */
  temperature: number;
}
