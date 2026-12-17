/** 뱃지 종류. `"new"`: 신규 게시글, `"hot"`: 인기 게시글 */
export type BadgeVariant = "new" | "hot";

/** 뱃지 모양. `"icon"`: 14px 원형 아이콘, `"text"`: NEW·HOT 글자가 들어간 알약 모양 */
export type BadgeType = "icon" | "text";

export const BADGE_ICON = {
  new: "NewBadge",
  hot: "HotBadge",
} as const satisfies Record<BadgeVariant, string>;

// TODO(수현): 확인 필요 - Figma `Accents/Red`(#ff383c)는 토큰 파일에 `accents.red`로 있지만 Tailwind 설정에 연결되지 않아
// `bg-accents-red` 클래스가 생성되지 않는다. 대응하는 배경(fill, bg)·글자색(fg) 토큰도 없어 값을 그대로 쓴다.
export const BADGE_TEXT_BG: Record<BadgeVariant, string> = {
  new: "bg-notificationBrand",
  hot: "bg-[#ff383c]",
};
