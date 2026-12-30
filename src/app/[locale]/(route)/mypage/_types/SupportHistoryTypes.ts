import type { CategoryType } from "@/types/CategoryTypes";

/** 신고하거나 문의한 게시글의 상태입니다. `RETURNED`는 주인에게 돌아간(되찾음) 게시글입니다. */
export type SupportPostStatus = "LOST" | "FOUND" | "RETURNED";

/** 신고나 문의 한 건에 딸린 게시글 사진입니다. */
export interface SupportHistoryImage {
  /** 사진 주소. 비어 있으면 카테고리 타일로 그립니다. */
  url: string | null;
  /** 게시글 카테고리. 사진이 없을 때 그릴 타일을 정합니다. */
  category: CategoryType;
  /** 게시글 사진 수. 목록에서 2장 이상일 때만 표시합니다. */
  count: number;
}

/** 내 신고 내역과 내 문의 내역이 함께 쓰는 한 건의 데이터입니다. */
export interface SupportHistoryRecord {
  id: number;
  /** 처리 상태. 화면마다 값이 달라 문구는 `SupportStatusOption`에서 찾습니다. */
  status: string;
  /** 게시글 상태. 게시글이 아닌 대상(사용자, 채팅방)이면 `null`입니다. */
  postStatus: SupportPostStatus | null;
  title: string;
  content: string;
  /** 접수한 시각(ISO 8601) */
  createdAt: string;
  /** 게시글 사진. 보여 줄 사진 칸이 없으면 `null`입니다. */
  image: SupportHistoryImage | null;
}

/** 관리자가 남긴 답변입니다. */
export interface SupportHistoryAnswer {
  content: string;
  /** 답변한 시각(ISO 8601) */
  answeredAt: string;
}

/** 상태 필터에 그릴 항목이자, 처리 상태 칩의 문구입니다. */
export interface SupportStatusOption {
  value: string;
  /** 번역된 문구 */
  label: string;
}
