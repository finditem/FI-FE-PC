/**
 * 헤더를 그리지 않는 경로 목록. 로케일 접두사를 뺀 경로이며, 하위 경로(`/login/email` 등)도 함께 숨긴다.
 * 헤더는 `[locale]/layout.tsx`에서 모든 화면에 그리므로, 헤더가 없는 화면을 새로 만들면 여기에 추가한다.
 * 토스트 위치도 `useIsHeaderHidden`으로 이 목록을 함께 따른다.
 */
export const HEADER_HIDDEN_PATHS = [
  "/login",
  "/sign-up",
  "/mypage/delete-account/complete",
] as const;
