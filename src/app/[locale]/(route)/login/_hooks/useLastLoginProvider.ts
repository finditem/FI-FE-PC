import { useSyncExternalStore } from "react";
import { getLastLoginProvider } from "@/utils";

const emptySubscribe = () => () => {};

/**
 * 이 브라우저에서 마지막으로 로그인에 성공한 방식을 반환합니다.
 *
 * @remarks
 * - 서버와 하이드레이션 렌더에서는 `null`을 반환해 서버 HTML과 어긋나지 않게 하고, 하이드레이션 뒤 `localStorage` 값을 읽습니다.
 * - 로그인 화면에 머무는 동안 값이 바뀌지 않으므로 저장소 변경은 구독하지 않습니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * const lastLoginProvider = useLastLoginProvider();
 * {lastLoginProvider === "kakao" && <RecentLoginBadge />}
 * ```
 */
const useLastLoginProvider = () =>
  useSyncExternalStore(emptySubscribe, getLastLoginProvider, () => null);

export default useLastLoginProvider;
