import type { PostListCardPost, ReviewCardReview } from "@/components";

const createUserPost = (postId: number, overrides: Partial<PostListCardPost> = {}) => ({
  postId,
  postType: "LOST" as const,
  category: "ELECTRONICS" as const,
  title: "게시글 제목",
  address: "서울특별시 노원구 00동",
  createdAt: "2025-11-11T10:00:00+09:00",
  summary:
    "서울시 노원구 00동 건물 화장실에서 핸드폰을 분실했어요 습득하신 분이 계시면 연락해 주세요. 케이스는 검은색이고 뒷면에 스티커가 붙어 있어요.",
  thumbnailUrl: "/mock/home-feed-iphone.webp",
  imageCount: 1,
  favoriteCount: 12,
  viewCount: 24,
  isNew: false,
  isHot: false,
  ...overrides,
});

const createUserComment = (commentId: number) => ({
  commentId,
  postId: commentId,
  content: "여기에 댓글 내용이 표기됩니다",
  createdAt: "2025-10-15T10:00:00+09:00",
  likeCount: 12,
});

const MOCK_USER_REVIEWS: ReviewCardReview[] = [
  {
    reviewId: 1,
    helpTypes: ["KIND_AND_WARM", "QUICK_RESPONSE"],
    content:
      "카페에 파란색 지갑을 두고 나와서 온종일 발만 동동굴렀는데, 물건 분실 등록하자마자 바로 연락이 왔어요.",
    createdAt: "2026-10-15T11:30:00+09:00",
    location: "성동구 성수1동",
    user: { nickname: "우주강아지", profileImageUrl: "/mock/list-detail-avatar.webp" },
  },
];

/** 다른 사용자 프로필 mock 데이터. 사용자 프로필 API를 연결하기 전까지 쓰며, 값은 Figma 사용자 프로필 시안(FNC-062)을 따른다. */
export const MOCK_USER_PROFILE = {
  nickname: "사용자 닉네임",
  profileImageUrl: "/mock/list-detail-avatar.webp",
  posts: [createUserPost(1, { address: "성수동1가" }), createUserPost(2), createUserPost(3)],
  comments: [createUserComment(1), createUserComment(2), createUserComment(3)],
  favorites: [createUserPost(4, { address: "성수동1가" }), createUserPost(5), createUserPost(6)],
  reviews: MOCK_USER_REVIEWS,
};

/** 탭마다 목록이 빈 사용자 프로필. 빈 화면과 로딩 화면을 확인하는 데 쓴다. */
export const MOCK_EMPTY_USER_PROFILE = {
  ...MOCK_USER_PROFILE,
  posts: [],
  comments: [],
  favorites: [],
  reviews: [],
};
