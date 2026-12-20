import type { CategoryType } from "@/types/CategoryTypes";

/** 게시글 종류. `"LOST"`: 분실, `"FOUND"`: 발견 */
export type PostType = "LOST" | "FOUND";

/** 게시글 카드 한 장의 값입니다. 게시글 API를 연결하면 응답 타입으로 바꿉니다. */
export interface PostListCardPost {
  postId: number;
  postType: PostType;
  category: CategoryType;
  title: string;
  /** 분실·발견 장소 */
  address: string;
  /** 등록 시각(ISO 8601) */
  createdAt: string;
  /** 본문 첫 줄 요약 */
  summary: string;
  /** 비어 있으면 카테고리 타일을 보여 줍니다. */
  thumbnailUrl: string | null;
  /** 게시글 사진 수. 2장 이상일 때만 썸네일에 표시합니다. */
  imageCount: number;
  favoriteCount: number;
  viewCount: number;
  /** 신규 게시글이면 제목 앞에 NEW 뱃지를 붙입니다. */
  isNew: boolean;
  /** 인기 게시글이면 제목 앞에 HOT 뱃지를 붙입니다. */
  isHot: boolean;
}
