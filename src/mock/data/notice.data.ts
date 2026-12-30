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
  commentCount: 3,
}));
