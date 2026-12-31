/** 계정 설정 화면에서 다른 화면으로 옮겨 가는 항목. 문구는 `MyPageAccount` 네임스페이스에서 `key`로 찾고, 주소는 FI-FE와 같다. */
export const ACCOUNT_ROUTE = [
  { key: "changePassword", iconName: "MypageChangePassword", pageLink: "/change-password" },
  { key: "deleteAccount", iconName: "MypageDeleteAccount", pageLink: "/mypage/delete-account" },
] as const;
