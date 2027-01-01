/**
 * 게시글 상세 화면의 게시글 mock 데이터. 게시글 상세 API를 연결하기 전까지 화면을 그리는 데 쓴다.
 * 값은 Figma 게시글 상세 시안(FNC-029)의 예시를 따르고, 사진은 다른 화면의 mock 사진을 다시 쓴다.
 */
export const MOCK_LIST_DETAIL_POST = {
  postId: 1,
  postType: "LOST" as const,
  postStatus: "SEARCHING" as const,
  category: "ELECTRONICS" as const,
  title: "여기에 게시글 제목이 들어갑니다",
  content:
    "서울시 노원구 00동 건물 화장실에서 핸드폰을 분실했어요.\n혹시 습득하신 분이 계시면 채팅 부탁드려요.",
  imageUrls: [
    "/mock/home-feed-iphone.webp",
    "/mock/list-police-wallet.webp",
    "/mock/home-feed-iphone.webp",
    "/mock/list-police-wallet.webp",
    "/mock/home-feed-iphone.webp",
  ],
  author: {
    nickname: "글자확인용임시닉네임",
    profileImageUrl: "/mock/list-detail-avatar.webp",
    postCount: 10000,
    chatCount: 10000,
  },
  address: "서울특별시 00구 00동",
  lostDate: "2026-07-22",
  createdAt: "2026-12-22T10:00:00+09:00",
  viewCount: 24,
  favoriteCount: 12,
  commentCount: 6,
  isFavorite: false,
};

/**
 * 게시글 상세 화면을 보는 사용자의 mock 상태. 로그인 상태와 게시글 API를 옮기기 전까지 즐겨찾기, 더보기 메뉴 흐름을 확인하는 데 쓴다.
 * `isLoggedIn`을 `false`로 바꾸면 로그인 안내 모달이, `isMine`을 `true`로 바꾸면 내 게시글 더보기 메뉴가 나온다.
 * `isPostUnavailable`을 `true`로 바꾸면 즐겨찾기, 댓글 좋아요, 댓글·답글 등록 때 삭제되었거나 상태가 바뀐 게시글 경고 토스트가 나온다.
 * `shouldFavoriteFail`, `shouldBlockFail`, `shouldDeleteFail`, `shouldStatusChangeFail`을 `true`로 바꾸면 즐겨찾기, 작성자 차단, 게시글 삭제, 상태 변경 실패 토스트가 나온다.
 * `shouldCommentLikeFail`을 `true`로 바꾸면 댓글 좋아요가 바뀌었다가 요청 실패로 되돌아간다.
 */
export const MOCK_LIST_DETAIL_VIEWER = {
  isLoggedIn: true,
  isMine: false,
  isPostUnavailable: false,
  shouldFavoriteFail: false,
  shouldBlockFail: false,
  shouldDeleteFail: false,
  shouldStatusChangeFail: false,
  shouldCommentLikeFail: false,
};
