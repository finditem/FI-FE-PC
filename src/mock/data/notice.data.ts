import type { CommentItemType } from "@/types/CommentItemType";

const createNoticeComment = (
  id: number,
  overrides: Partial<CommentItemType> = {}
): CommentItemType => ({
  id,
  deleted: false,
  depth: 0,
  content: "기본 댓글",
  createdAt: "2025-05-06T10:00:00+09:00",
  authorResponse: { userId: id, nickName: "닉네임", profileImage: "" },
  childCommentCount: 0,
  imageList: [],
  likeCount: 12,
  isLike: false,
  canEdit: false,
  canDelete: false,
  ...overrides,
});

/**
 * 공지사항 상세의 댓글 mock 데이터. 댓글 API를 연결하기 전까지 댓글 목록과 더 보기 흐름을 확인하는 데 쓴다.
 * 값은 Figma 공지사항 상세(22006:72122)의 예시를 따르고, 더 보기를 확인할 수 있게 한 번에 보여 주는 3개보다 많이 둔다.
 */
export const MOCK_NOTICE_COMMENTS: CommentItemType[] = [
  createNoticeComment(1, { childCommentCount: 1 }),
  createNoticeComment(2, { childCommentCount: 5 }),
  createNoticeComment(3),
  createNoticeComment(4, { content: "점검 시간이 언제까지인지 궁금해요.", childCommentCount: 1 }),
  createNoticeComment(5, { content: "안내 감사합니다." }),
];

/** 공지사항 댓글의 답글 mock 데이터. 댓글 ID별 답글 목록이고, 개수는 각 댓글의 `childCommentCount`와 맞춘다. */
export const MOCK_NOTICE_REPLIES: Record<number, CommentItemType[]> = Object.fromEntries(
  MOCK_NOTICE_COMMENTS.map(({ id, childCommentCount }) => [
    id,
    Array.from({ length: childCommentCount }, (_, index) =>
      createNoticeComment(id * 100 + index + 1, { depth: 1, content: `답글 ${index + 1}번` })
    ),
  ])
);

/**
 * 공지사항에 댓글을 쓰는 사용자의 mock 상태. 로그인과 댓글 등록 API를 옮기기 전까지 입력 칸과 등록 흐름을 확인하는 데 쓴다.
 * `isLoggedIn`을 `false`로 바꾸면 로그인 안내 모달이, `shouldSubmitFail`을 `true`로 바꾸면 등록 실패 토스트가 나온다.
 */
export const MOCK_NOTICE_COMMENT_WRITER = {
  userId: 999,
  nickName: "우주강아지",
  profileImage: "/mock/list-detail-avatar.webp",
  isLoggedIn: true,
  shouldSubmitFail: false,
};

/**
 * 공지사항 목록과 상세의 mock 데이터. 공지사항 API를 연결하기 전까지 화면을 그리는 데 쓴다.
 * 뱃지, 사진 유무, 추천·조회 수의 기본값은 Figma 공지사항 목록(21290:69734) 시안을 따르고, 검색과 정렬을 확인할 수 있게 제목, 날짜, 조회 수를 서로 다르게 둔다.
 */
export const MOCK_NOTICES = [
  {
    title: "[공지] 서비스 점검 안내",
    createdAt: "2025-10-15T09:00:00",
    viewCount: 24,
    isNew: true,
  },
  { title: "[공지] 개인정보 처리방침 변경 안내", createdAt: "2025-10-14T09:00:00", viewCount: 320 },
  { title: "분실물 찾기 캠페인", createdAt: "2025-10-10T09:00:00", viewCount: 156 },
  { title: "앱 업데이트 안내", createdAt: "2025-09-25T09:00:00", viewCount: 89 },
  { title: "찾길 이용 가이드", createdAt: "2025-09-01T09:00:00", viewCount: 234 },
].map((notice, index) => ({
  isNew: false,
  ...notice,
  noticeId: index + 1,
  isHot: index === 1,
  content: `${notice.title} 내용이 들어갑니다. 이 글은 텍스트가 들어가는 느낌을 확인하기 위해 임의로 작성하는 글입니다. 여기에 공지사항 내용이 들어갑니다. 이 글은 텍스트가 들어가는 느낌을 확인하기 위해 임의로 작성하는 글입니다.`,
  authorName: "관리자",
  thumbnailUrl: index > 1 ? "/mock/home-feed-iphone.webp" : null,
  likeCount: 12,
  likeStatus: false,
  commentCount: MOCK_NOTICE_COMMENTS.length,
}));
