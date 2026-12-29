import type { CommentItemType } from "@/types/CommentItemType";

const MOCK_COMMENT_CONTENT =
  "서울시 노원구 00동 건물 화장실에서 핸드폰을 분실했어요. 혹시 습득하신 분이 계시면 채팅 부탁드려요.";

const createMockComment = (
  id: number,
  overrides: Partial<CommentItemType> = {}
): CommentItemType => ({
  id,
  deleted: false,
  depth: 0,
  content: MOCK_COMMENT_CONTENT,
  createdAt: "2025-05-06T10:00:00+09:00",
  authorResponse: { userId: id, nickName: "asdasdasd", profileImage: "" },
  childCommentCount: 1,
  imageList: [],
  likeCount: 12,
  isLike: false,
  canEdit: false,
  canDelete: false,
  ...overrides,
});

/**
 * 게시글 상세 화면의 댓글 mock 데이터. 댓글 API를 연결하기 전까지 댓글 목록과 더 보기 흐름을 확인하는 데 쓴다.
 * 값은 Figma 게시글 상세 시안(FNC-029)의 예시를 따르고, 더 보기를 확인할 수 있게 한 번에 보여 주는 6개보다 많이 둔다.
 */
export const MOCK_LIST_DETAIL_COMMENTS: CommentItemType[] = [
  // Figma 내 댓글 메뉴 시안처럼 첫 댓글은 내가 쓴 댓글로 두어 삭제 메뉴를 확인한다.
  createMockComment(1, {
    canEdit: true,
    canDelete: true,
    authorResponse: {
      userId: 1,
      nickName: "글자확인용임시닉네임",
      profileImage: "/mock/list-detail-avatar.webp",
    },
  }),
  createMockComment(2, { isLike: true, likeCount: 13 }),
  createMockComment(3, {
    content: "저도 비슷한 곳에서 잃어버린 적이 있어요.\n경비실에 먼저 물어보세요.",
  }),
  createMockComment(4, { childCommentCount: 3 }),
  createMockComment(5, { childCommentCount: 0, likeCount: 0 }),
  createMockComment(6),
  createMockComment(7, { createdAt: "2025-05-05T18:30:00+09:00" }),
  createMockComment(8, { childCommentCount: 0 }),
  createMockComment(9),
  createMockComment(10, { childCommentCount: 0, likeCount: 3 }),
  createMockComment(11),
  createMockComment(12, { childCommentCount: 0 }),
];

/**
 * 게시글 상세 화면의 답글 mock 데이터. 댓글 ID별 답글 목록이고, 개수는 각 댓글의 `childCommentCount`와 맞춘다.
 */
export const MOCK_LIST_DETAIL_REPLIES: Record<number, CommentItemType[]> = Object.fromEntries(
  MOCK_LIST_DETAIL_COMMENTS.map((comment) => [
    comment.id,
    Array.from({ length: comment.childCommentCount }, (_, index) =>
      createMockComment(comment.id * 100 + index + 1, { depth: 1, childCommentCount: 0 })
    ),
  ])
);

/**
 * 게시글 상세 화면에서 댓글을 쓰는 사용자의 mock 상태. 댓글 등록 API를 옮기기 전까지 입력 칸과 등록 흐름을 확인하는 데 쓴다.
 * `shouldSubmitFail`, `shouldDeleteFail`을 `true`로 바꾸면 등록, 삭제 실패 토스트가 나온다. 로그인 여부는 `MOCK_LIST_DETAIL_VIEWER.isLoggedIn`을 따른다.
 */
export const MOCK_COMMENT_WRITER = {
  userId: 999,
  nickName: "글자확인용임시닉네임",
  profileImage: "/mock/list-detail-avatar.webp",
  shouldSubmitFail: false,
  shouldDeleteFail: false,
};
