/** 탈퇴 사유 목록. `value`는 FI-FE와 같은 API 값이고, 문구는 `MyPageDeleteAccount`의 `reason`에서 `labelKey`로 찾는다. */
export const DELETE_REASON_LIST = [
  { value: "NOT_USING", labelKey: "notUsing" },
  { value: "LOW_TRUST", labelKey: "lowTrust" },
  { value: "DIFFICULT_TO_USE", labelKey: "difficultToUse" },
  { value: "DUPLICATE_ACCOUNT", labelKey: "duplicateAccount" },
  { value: "UNPLEASANT_USER", labelKey: "unpleasantUser" },
  { value: "UNFAIR_RESTRICTION", labelKey: "unfairRestriction" },
  { value: "OTHER", labelKey: "other" },
] as const;

/** 한 번에 고를 수 있는 탈퇴 사유 수 */
export const MAX_REASON_COUNT = 3;
