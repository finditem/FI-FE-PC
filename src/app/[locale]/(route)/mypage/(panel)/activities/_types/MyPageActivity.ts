import type { ACTIVITY_STYLE, ACTIVITY_TYPE_FILTERS } from "../_constants/ACTIVITY_CONST";

/** 내 활동 한 개의 값입니다. 활동 내역 API를 연결하면 응답 타입으로 바꿉니다. */
export interface MyPageActivity {
  activityId: number;
  type: keyof typeof ACTIVITY_STYLE;
  /** 활동 시각(ISO 8601) */
  createdAt: string;
  /** 게시글 제목, 댓글 내용, 문의 제목처럼 활동한 대상. 알림 설정 변경에는 없습니다. */
  content?: string;
}

/** 필터 모달에서 고른 유형. `"ALL"`이면 모든 활동을 보여 줍니다. */
export type ActivityTypeFilterValue = (typeof ACTIVITY_TYPE_FILTERS)[number];
