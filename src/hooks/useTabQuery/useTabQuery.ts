"use client";

import { useSearchParams } from "next/navigation";
import { usePathname, useRouter } from "@/i18n/navigation";

const TAB_PARAM = "tab";

/**
 * 고른 탭을 주소의 `?tab=` 쿼리로 읽고 바꾸는 훅입니다. FI-FE `useReviewTabQuery`, `useUserProfileTabQuery`와 같은 규칙입니다.
 *
 * @remarks
 * - 값이 없거나 목록에 없는 값이면 첫 번째 탭을 씁니다. 첫 번째 탭을 고르면 쿼리를 지웁니다.
 * - `replace`로 이동해 뒤로 가기 기록을 쌓지 않고, 다른 쿼리는 그대로 둡니다.
 * - `useSearchParams`를 쓰므로 정적 렌더링되는 페이지에서는 Suspense 경계 안에서 호출합니다.
 *
 * @param tabs - 탭 값 목록. 첫 번째 값이 기본 탭입니다.
 *
 * @returns 탭 상태와 핸들러 객체
 * - `tab`: 지금 고른 탭
 * - `setTab`: 탭을 바꿉니다.
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * const { tab, setTab } = useTabQuery(["received", "sent"] as const);
 * ```
 */
const useTabQuery = <T extends string>(tabs: readonly [T, ...T[]]) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const tab = tabs.find((value) => value === searchParams.get(TAB_PARAM)) ?? tabs[0];

  const setTab = (nextTab: T) => {
    const params = new URLSearchParams(searchParams.toString());

    if (nextTab === tabs[0]) params.delete(TAB_PARAM);
    else params.set(TAB_PARAM, nextTab);

    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  return { tab, setTab };
};

export default useTabQuery;
