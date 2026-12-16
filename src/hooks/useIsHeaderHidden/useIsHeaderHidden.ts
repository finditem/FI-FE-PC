"use client";

import { usePathname } from "@/i18n/navigation";
import { HEADER_HIDDEN_PATHS } from "@/constants/HEADER_HIDDEN_PATHS";

/**
 * 현재 화면에서 공통 헤더를 숨기는지 알려 주는 훅입니다.
 *
 * @remarks
 * - `HEADER_HIDDEN_PATHS`의 경로와 그 하위 경로(`/login/email` 등)에서 `true`를 돌려줍니다. 로케일 접두사는 빼고 비교합니다.
 * - 헤더와 토스트 위치처럼 헤더 유무에 따라 달라지는 곳이 같은 기준을 쓰도록 이 훅으로 판단합니다.
 *
 * @returns 헤더를 숨기는 화면이면 `true`
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * const isHeaderHidden = useIsHeaderHidden();
 * ```
 */
const useIsHeaderHidden = () => {
  const pathname = usePathname();

  return HEADER_HIDDEN_PATHS.some((path) => pathname === path || pathname.startsWith(`${path}/`));
};

export default useIsHeaderHidden;
