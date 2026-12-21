"use client";

import { useSearchParams } from "next/navigation";
import { usePathname, useRouter } from "@/i18n/navigation";
import {
  CATEGORY_PARAM,
  FEED_PARAM,
  FEED_PARAM_VALUE,
  HOME_ITEM_CATEGORIES,
} from "../../_constants/HOME_CONST";
import type { HomeItemCategory } from "../../_types/HomeItem";

/**
 * 왼쪽 패널의 게시글 목록 열림 여부(`?feed=post`)와 카테고리 필터(`?category`)를 쿼리로 읽고 바꾸는 훅입니다.
 *
 * @remarks
 * - FI-FE `useHomeFilterQuery`와 같은 쿼리 이름을 써서, 게시글 API를 옮길 때 요청 조건을 그대로 가져갈 수 있습니다.
 * - 필터를 바꿀 때는 `replace`로 이동해 뒤로 가기 기록을 쌓지 않습니다.
 * - `useSearchParams`를 쓰므로 정적 렌더링되는 페이지에서는 Suspense 경계 안에서 호출합니다.
 *
 * @returns 게시글 목록 패널에 필요한 상태와 핸들러 객체
 * - `isFeedOpen`: 왼쪽 패널을 게시글 목록으로 바꿔 보여 줄지 여부
 * - `selectedCategory`: 선택한 카테고리. 없거나 알 수 없는 값이면 `undefined`
 * - `setCategory`: 카테고리를 고릅니다. `undefined`를 넘기면 카테고리 필터를 지웁니다.
 * - `resetFilter`: "모두보기" 핸들러. 카테고리가 있으면 지우고, 이미 없으면 목록을 닫아 기본 패널로 돌아갑니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * const { isFeedOpen, selectedCategory, setCategory, resetFilter } = useHomeFeedQuery();
 * ```
 */
const useHomeFeedQuery = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const isFeedOpen = searchParams.get(FEED_PARAM) === FEED_PARAM_VALUE;
  const categoryParam = searchParams.get(CATEGORY_PARAM)?.toUpperCase();
  const selectedCategory = HOME_ITEM_CATEGORIES.find((category) => category === categoryParam);

  const replaceQuery = (updater: (params: URLSearchParams) => void) => {
    const params = new URLSearchParams(searchParams.toString());
    updater(params);
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const setCategory = (category?: HomeItemCategory) => {
    replaceQuery((params) => {
      if (category) params.set(CATEGORY_PARAM, category.toLowerCase());
      else params.delete(CATEGORY_PARAM);
    });
  };

  const resetFilter = () => {
    replaceQuery((params) => {
      if (selectedCategory) params.delete(CATEGORY_PARAM);
      else params.delete(FEED_PARAM);
    });
  };

  return { isFeedOpen, selectedCategory, setCategory, resetFilter };
};

export default useHomeFeedQuery;
