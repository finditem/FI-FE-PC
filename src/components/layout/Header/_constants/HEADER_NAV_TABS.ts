/**
 * 헤더 탭 목록. `key`는 `Header` 번역 네임스페이스의 키다.
 * `className`은 Figma 탭 너비(홈 48px, 게시글 목록 115px, 채팅은 좌우 16px 여백)를 맞추는 값이다.
 */
export const HEADER_NAV_TABS = [
  { key: "home", href: "/", className: "min-w-12 px-2.5" },
  { key: "list", href: "/list", className: "min-w-[115px] px-2.5" },
  { key: "chat", href: "/chat", className: "px-4" },
] as const;
