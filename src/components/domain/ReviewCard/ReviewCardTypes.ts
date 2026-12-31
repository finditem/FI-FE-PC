/** 후기에서 고른 도움 종류입니다. FI-FE `ReviewHelpType`의 후기 API 값과 같습니다. */
export type ReviewHelpType =
  | "KIND_AND_WARM"
  | "TRUSTWORTHY_COMMUNICATION"
  | "QUICK_RESPONSE"
  | "SAFE_STORAGE"
  | "USEFUL_INFORMATION";

/** 후기 카드 한 장의 값입니다. 후기 목록 API를 연결하면 응답 타입으로 바꿉니다. */
export interface ReviewCardReview {
  reviewId: number;
  /** 고른 도움 종류. 첫 번째만 문구로 보여 주고 나머지는 "+N"으로 묶습니다. */
  helpTypes: ReviewHelpType[];
  /** 후기 본문. 입력하지 않았으면 `null`입니다. */
  content: string | null;
  /** 작성 시각(ISO 8601) */
  createdAt: string;
  /** 작성자 동네. FI-FE 후기 목록 API 응답에는 아직 없습니다. */
  location?: string;
  user: {
    /** 탈퇴한 회원이면 `null`이고, 대체 문구를 보여 줍니다. */
    nickname: string | null;
    /** 비어 있으면 기본 프로필 아이콘을 그립니다. */
    profileImageUrl: string | null;
  };
}
