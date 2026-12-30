/**
 * 사이드 패널의 펼침 메뉴 목록. 문구는 `MyPageMenu` 네임스페이스에서 `key`로 찾는다.
 * 주소는 FI-FE와 같게 맞추고, 로그아웃처럼 이동하지 않는 항목은 `pageLink`를 두지 않는다.
 */
export const MYPAGE_MENU_LIST = [
  {
    key: "myActivity",
    pages: [
      { key: "myPosts", iconName: "MypagePosts", pageLink: "/mypage/posts" },
      { key: "myComments", iconName: "MypageComments", pageLink: "/mypage/comments" },
      { key: "favorites", iconName: "MypageFavorites", pageLink: "/mypage/favorites" },
      { key: "myActivities", iconName: "MypageActivities", pageLink: "/mypage/activities" },
      { key: "blockedUsers", iconName: "MypageBlockedUsers", pageLink: "/mypage/blocked-users" },
    ],
  },
  {
    key: "notification",
    pages: [
      { key: "alert", iconName: "MypageNotificationSettings", pageLink: "/alert" },
      {
        key: "keywordNotification",
        iconName: "MypageKeywordNotification",
        pageLink: "/mypage/notifications",
      },
    ],
  },
  {
    key: "reportInquiry",
    pages: [
      { key: "myReports", iconName: "MypageReports", pageLink: "/mypage/reports" },
      { key: "myInquiries", iconName: "MypageInquiries", pageLink: "/mypage/inquiries" },
      { key: "faq", iconName: "MypageFaq", pageLink: "/support" },
    ],
  },
  {
    key: "accountManagement",
    // 메뉴 항목은 없지만 이 묶음에 속한 화면. 시안대로 묶음만 펼치고 항목은 강조하지 않는다.
    relatedPaths: ["/change-password", "/mypage/delete-account"],
    pages: [
      // Figma 언어 아이콘은 20px로, 16px인 MypageLanguageSettings가 아니라 헤더 언어 아이콘과 모양이 같다.
      { key: "languageSettings", iconName: "HeaderTranslate", pageLink: "/mypage/language" },
      { key: "accountSettings", iconName: "MypageAccountSettings", pageLink: "/mypage/account" },
      { key: "logout", iconName: "MypageLogout" },
    ],
  },
  {
    key: "servicePolicy",
    pages: [
      { key: "notice", iconName: "MypageNotice", pageLink: "/notice" },
      { key: "serviceIntro", iconName: "MypageServiceIntro", pageLink: "/hello" },
      { key: "privacyPolicy", iconName: "MypagePrivacyPolicy", pageLink: "/terms/privacy" },
      { key: "serviceTerms", iconName: "MypageServiceTerms", pageLink: "/terms/service" },
      { key: "marketingTerms", iconName: "MypageMarketingTerms", pageLink: "/terms/marketing" },
      { key: "contentPolicy", iconName: "MypageContentPolicy", pageLink: "/terms/contentPolicy" },
    ],
  },
] as const;

/** 프로필 카드 아래 바로가기 세 칸. 문구는 `MyPageMenu` 네임스페이스에서 `key`로 찾는다. */
export const MYPAGE_TAP_CONFIG = [
  { key: "review", iconName: "MypageReview", pageLink: "/mypage/reviews" },
  { key: "favoritePlaces", iconName: "MypageFavoritePlaces", pageLink: "/mypage/favorite-places" },
  { key: "chatList", iconName: "MypageChatList", pageLink: "/chat" },
] as const;
