/**
 * 마이페이지 신고/문의 화면의 mock 데이터. 신고와 문의 API를 연결하기 전까지 화면을 그리는 데 쓴다.
 * 문구와 날짜는 Figma 신고/문의 시안(FNC-050)의 예시를 따르고, 상태별 화면을 볼 수 있게 상태를 하나씩 나눠 넣었다.
 */
const CASE_IMAGE = {
  url: "/mock/home-feed-iphone.webp",
  category: "ELECTRONICS",
  count: 1,
} as const;
const CATEGORY_TILE_IMAGE = { url: null, category: "ELECTRONICS", count: 5 } as const;

export const MOCK_MYPAGE_REPORTS = [
  {
    id: 1,
    status: "PENDING",
    postStatus: "FOUND",
    reason: "IRRELEVANT_CONTENT",
    content: "게시글 사진과 설명이 서로 다른 물건이에요.",
    createdAt: "2026-09-23T14:20:00",
    image: null,
    answer: null,
  },
  {
    id: 2,
    status: "REVIEWED",
    postStatus: "FOUND",
    reason: "SPAM",
    content: "습득물 안내 대신 중고 거래 링크가 올라와 있어요.",
    createdAt: "2026-09-23T11:05:00",
    image: null,
    answer: null,
  },
  {
    id: 3,
    status: "RESOLVED",
    postStatus: "RETURNED",
    reason: "FALSE_CLAIM",
    content: "제가 잃어버린 휴대폰인데 다른 분이 주인이라고 하세요.",
    createdAt: "2026-09-23T09:40:00",
    image: CATEGORY_TILE_IMAGE,
    answer: {
      content:
        "신고해 주셔서 감사합니다. 두 분의 구매 내역을 확인해 실제 주인에게 물건이 전달되도록 안내했어요.",
      answeredAt: "2026-09-25T10:00:00",
    },
  },
  {
    id: 4,
    status: "RESOLVED",
    postStatus: "FOUND",
    reason: "DUPLICATE",
    content:
      "같은 사진으로 여러 번 게시글을 올리고 있어서 실제 습득물이 아닌 것 같아요. 확인 부탁드립니다.",
    createdAt: "2025-10-20T16:30:00",
    image: CASE_IMAGE,
    answer: {
      content:
        "신고해 주셔서 감사합니다. 확인 결과 운영정책 위반이 확인되어 해당 게시글을 삭제하고 작성자에게 이용 제한 조치를 했어요.",
      answeredAt: "2026-12-06T10:00:00",
    },
  },
] as const;

export const MOCK_MYPAGE_INQUIRIES = [
  {
    id: 1,
    status: "RECEIVED",
    postStatus: "FOUND",
    title: "습득물 게시글의 위치가 지도와 달라요.",
    content: "게시글에는 노원역이라고 적혀 있는데 지도에는 다른 곳이 표시돼요.",
    createdAt: "2026-09-23T15:10:00",
    image: null,
    answer: null,
  },
  {
    id: 2,
    status: "PENDING",
    postStatus: "FOUND",
    title: "작성자와 연락이 닿지 않아요.",
    content: "채팅을 보냈는데 일주일째 답장이 없어요. 다른 연락 방법이 있을까요?",
    createdAt: "2026-09-23T10:25:00",
    image: null,
    answer: null,
  },
  {
    id: 3,
    status: "ANSWERED",
    postStatus: "RETURNED",
    title: "찾은 물건의 게시글을 다시 열 수 있나요?",
    content: "실수로 되찾음으로 바꿨는데 아직 물건을 받지 못했어요.",
    createdAt: "2026-09-23T08:50:00",
    image: CATEGORY_TILE_IMAGE,
    answer: {
      content:
        "문의해 주셔서 감사합니다. 게시글 상세의 더보기 메뉴에서 상태를 다시 바꿀 수 있어요.",
      answeredAt: "2026-09-24T10:00:00",
    },
  },
  {
    id: 4,
    status: "ANSWERED",
    postStatus: "FOUND",
    title: "실제 분실물/습득물이 아닌 내용이에요.",
    content: "실제로 주운 물건이 맞는지 궁금해요. 혹시 허위 게시글이라면 확인 부탁드립니다.",
    createdAt: "2025-10-20T13:15:00",
    image: CASE_IMAGE,
    answer: {
      content:
        "문의해 주셔서 감사합니다. 확인 결과, 해당 작성자가 동일한 사진으로 습득물 게시글을 반복 등록한 것이 확인되었어요.",
      answeredAt: "2026-12-06T10:00:00",
    },
  },
] as const;
