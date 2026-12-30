/** 공지사항 한 건의 값입니다. 공지사항 목록·상세 API를 연결하면 응답 타입으로 바꿉니다. */
export interface Notice {
  noticeId: number;
  title: string;
  content: string;
  authorName: string;
  /** 등록 시각(ISO 8601) */
  createdAt: string;
  /** 목록 오른쪽에 그릴 사진. 비어 있으면 사진 자리를 만들지 않습니다. */
  thumbnailUrl: string | null;
  likeCount: number;
  commentCount: number;
  viewCount: number;
  /** 내가 추천했는지 여부 */
  likeStatus: boolean;
  /** 새 공지면 NEW 뱃지를 붙입니다. */
  isNew: boolean;
  /** 인기 공지면 HOT 뱃지를 붙입니다. */
  isHot: boolean;
}
