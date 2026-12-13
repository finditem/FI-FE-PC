/** 페이지네이션 한 칸. 숫자는 페이지 번호이고, `"ellipsis"`는 건너뛴 구간을 뜻합니다. */
export type PaginationItem = number | "ellipsis";

/** 페이지 번호를 모두 보여 주는 최대 페이지 수. 이보다 많으면 말줄임으로 줄입니다. */
const MAX_FULL_PAGES = 6;

/**
 * 페이지네이션에 보여 줄 번호 목록을 만듭니다. 항상 첫 페이지와 마지막 페이지를 보여 주고, 사이는 말줄임으로 줄입니다.
 *
 * @remarks
 * - 앞쪽(1~3페이지)에서는 Figma 시안처럼 `1 2 3 4 … 마지막`을 보여 줍니다.
 * - 뒤쪽에서는 `1 … 마지막-3 ~ 마지막`, 가운데에서는 `1 … 현재-1 현재 현재+1 … 마지막`을 보여 줍니다.
 *
 * @param currentPage - 1부터 시작하는 현재 페이지
 * @param totalPages - 전체 페이지 수
 * @returns 화면 왼쪽부터 놓을 칸 목록
 *
 * @author suhyeon
 *
 * @example
 * ```ts
 * getPaginationItems(1, 10); // [1, 2, 3, 4, "ellipsis", 10]
 * ```
 */
const getPaginationItems = (currentPage: number, totalPages: number): PaginationItem[] => {
  if (totalPages <= MAX_FULL_PAGES) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  if (currentPage <= 3) return [1, 2, 3, 4, "ellipsis", totalPages];

  if (currentPage >= totalPages - 2) {
    return [1, "ellipsis", totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
  }

  return [1, "ellipsis", currentPage - 1, currentPage, currentPage + 1, "ellipsis", totalPages];
};

export default getPaginationItems;
