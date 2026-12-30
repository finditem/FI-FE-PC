import type { ReviewCardReview } from "@/components";

/** 마이페이지 찾길 후기의 받은 후기 mock 데이터. 후기 API를 연결하기 전까지 쓰며, 값은 Figma 후기 시안(FNC-041)을 따른다. */
export const MOCK_MYPAGE_RECEIVED_REVIEWS: ReviewCardReview[] = [
  {
    reviewId: 1,
    helpTypes: ["KIND_AND_WARM", "QUICK_RESPONSE"],
    content:
      "카페에 파란색 지갑을 두고 나와서 온종일 발만 동동굴렀는데, 물건 분실 등록하자마자 바로 연락이 왔어요.",
    createdAt: "2026-10-15T11:30:00+09:00",
    location: "성동구 성수1동",
    user: { nickname: "우주강아지", profileImageUrl: "/mock/list-detail-avatar.webp" },
  },
  {
    reviewId: 2,
    helpTypes: ["SAFE_STORAGE"],
    content:
      "지하철에서 잃어버린 휴대폰을 며칠 동안 안전하게 보관해 주셨어요. 제가 가지러 갈 때까지 시간도 맞춰 주시고, 만나서도 친절하게 돌려주셔서 정말 감사했어요. 덕분에 소중한 사진을 모두 되찾았고, 저도 다음에 꼭 다른 분을 도와드리려고 해요.",
    createdAt: "2026-10-12T18:00:00+09:00",
    location: "성동구 성수1동",
    user: { nickname: null, profileImageUrl: null },
  },
];
