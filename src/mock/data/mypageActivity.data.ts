import type { PostListCardPost, PostStatus } from "@/components";

/**
 * 마이페이지 내 활동 화면(내가 쓴 게시글, 즐겨찾기 목록)의 mock 데이터. 각 목록 API를 연결하기 전까지 쓴다.
 * 앞의 세 개는 Figma 시안(FNC-050)의 예시 값이고, 나머지는 기간·분류·카테고리·지역·정렬 필터가 걸리는지 확인할 수 있게 값을 다르게 두었다.
 */
const createMockPost = (
  postId: number,
  overrides: Partial<PostListCardPost & { postStatus: PostStatus }> = {}
): PostListCardPost & { postStatus: PostStatus } => ({
  postId,
  postType: "FOUND",
  postStatus: "SEARCHING",
  category: "ELECTRONICS",
  title: "게시글 제목",
  address: "서울특별시 노원구 00동",
  createdAt: "2025-11-11",
  summary:
    "서울시 노원구 00동 건물 화장실에서 핸드폰을 분실했어요 습득하신 분이 계시면 연락해 주세요 텍스트 길이 확인",
  thumbnailUrl: "/mock/home-feed-iphone.webp",
  imageCount: 1,
  favoriteCount: 12,
  viewCount: 24,
  isNew: false,
  isHot: true,
  ...overrides,
});

export const MOCK_MYPAGE_POSTS = [
  createMockPost(1),
  createMockPost(2),
  createMockPost(3),
  createMockPost(4, {
    postType: "LOST",
    category: "WALLET",
    title: "노란색 반지갑",
    address: "서울시 광진구 화양동",
    createdAt: "2025-10-02",
    summary: "건대입구역 근처에서 노란색 반지갑을 잃어버렸어요. 안에 카드 두 장이 들어 있어요.",
    thumbnailUrl: null,
    favoriteCount: 31,
    viewCount: 40,
    isHot: false,
  }),
  createMockPost(5, {
    postType: "LOST",
    postStatus: "FOUND",
    category: "BAG",
    title: "검정 백팩",
    address: "경기 광명시 철산동",
    createdAt: "2025-08-15",
    summary: "철산역 카페에 검정 백팩을 두고 나왔는데 다행히 찾았어요.",
    thumbnailUrl: null,
    favoriteCount: 3,
    viewCount: 152,
    isHot: false,
  }),
];

export const MOCK_MYPAGE_FAVORITE_POSTS = [
  createMockPost(11),
  createMockPost(12),
  createMockPost(13),
  createMockPost(14, {
    postType: "LOST",
    category: "ID_CARD",
    title: "학생증",
    address: "서울시 광진구 군자동",
    createdAt: "2025-09-21",
    summary: "군자역 버스 정류장에서 학생증을 잃어버렸어요.",
    thumbnailUrl: null,
    favoriteCount: 45,
    viewCount: 61,
    isNew: true,
    isHot: false,
  }),
];

/** 내가 쓴 댓글 mock 데이터. 앞의 세 개는 Figma 시안(FNC-050)의 일반 댓글, 답글, 사진 댓글이고, 나머지는 검색과 기간 확인용이다. */
export const MOCK_MYPAGE_COMMENTS = [
  { commentId: 1, postId: 1, content: "여기에 댓글 내용이 표기됩니다", createdAt: "2025-10-15" },
  {
    commentId: 2,
    postId: 1,
    mentionNickname: "대댓글사용자",
    content: "여기에 댓글 내용이 표기됩니다",
    createdAt: "2025-10-15",
  },
  {
    commentId: 3,
    postId: 2,
    content: "여기에 댓글 내용이 표기됩니다",
    createdAt: "2025-10-15",
    imageUrl: "/mock/home-feed-iphone.webp",
  },
  {
    commentId: 4,
    postId: 4,
    content: "건대입구역 유실물 센터에 노란색 지갑이 들어왔다고 해요. 한번 전화해 보세요.",
    createdAt: "2025-10-02",
  },
  {
    commentId: 5,
    postId: 5,
    content: "철산역 카페 직원분께 여쭤보니 가방을 맡아 두셨대요.",
    createdAt: "2025-08-15",
  },
].map((comment) => ({ likeCount: 12, ...comment }));

/** 내가 차단한 계정 mock 데이터. 닉네임은 Figma 시안(FNC-050)의 예시를 따르고, 마지막 사용자는 기본 프로필을 확인할 수 있게 사진이 없다. */
export const MOCK_MYPAGE_BLOCKED_USERS = [1, 2, 3].map((userId) => ({
  userId,
  nickname: "사용자닉네임최대열자",
  profileImageUrl: userId < 3 ? "/mock/list-detail-avatar.webp" : null,
}));

/** 내 활동 내역 mock 데이터. 종류, 순서, 문구는 Figma 시안(FNC-050)의 예시를 따른다. */
export const MOCK_MYPAGE_ACTIVITIES = (
  [
    ["2025-10-20", "POST", "여기에 게시글 제목이 표기됩니다."],
    ["2025-10-20", "COMMENT", "여기에 댓글 내용이 표기됩니다."],
    ["2025-10-20", "FAVORITE", "여기에 즐겨찾기한 게시글 제목이 표기됩니다."],
    ["2025-10-20", "INQUIRY_ANSWERED", "여기에 문의 제목이 표기됩니다."],
    ["2025-10-20", "INQUIRY_RECEIVED", "여기에 문의 제목이 표기됩니다."],
    ["2025-10-20", "REPORT_RECEIVED", "여기에 신고 유형이 표기됩니다."],
    ["2025-10-20", "REPORT_ANSWERED", "여기에 신고 처리 결과가 표기됩니다."],
    ["2025-10-20", "NOTIFICATION_SETTING"],
    ["2025-10-19", "POST", "여기에 게시글 제목이 표기됩니다."],
    ["2025-10-19", "COMMENT", "여기에 댓글 내용이 표기됩니다."],
  ] as const
).map(([date, type, content], index) => ({
  activityId: index + 1,
  type,
  createdAt: `${date}T18:00:00+09:00`,
  content,
}));
