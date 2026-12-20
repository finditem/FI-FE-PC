import { useEffect, useState } from "react";
import type { RecentSearch } from "@/components/common";

const STORAGE_KEY = "recent-place-search";
const MAX_RECENT_SEARCH_COUNT = 10;

const readStorage = (): RecentSearch[] => {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

/**
 * 위치 검색의 최근 검색어 목록을 `localStorage`에 저장하고 읽어 오는 훅입니다.
 *
 * @returns 최신순 최근 검색 목록과 추가·삭제·전체 삭제 함수
 *
 * @remarks
 * - 서버 렌더링 결과와 맞추기 위해 처음에는 빈 목록을 돌려주고, 마운트한 뒤 저장된 목록을 읽어 옵니다.
 * - 같은 검색어를 다시 넣으면 맨 앞으로 옮기고 검색 시각만 새로 찍습니다. 최대 10개까지 남깁니다.
 * - 앞뒤 공백을 빼고 저장하며, 빈 검색어는 무시합니다.
 * - 저장 값이 깨져 있으면 빈 목록으로 시작합니다.
 *
 * @author suhyeon
 */

/**
 * @example
 * ```tsx
 * const { recentSearches, addRecentSearch, removeRecentSearch, clearRecentSearch } =
 *   useRecentPlaceSearch();
 *
 * addRecentSearch("성수역");
 * ```
 */

const useRecentPlaceSearch = () => {
  const [recentSearches, setRecentSearches] = useState<RecentSearch[]>([]);

  useEffect(() => {
    setRecentSearches(readStorage());
  }, []);

  const save = (next: RecentSearch[]) => {
    setRecentSearches(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // 저장 공간을 쓸 수 없는 환경(사생활 보호 모드 등)에서는 화면 상태만 바꾼다.
    }
  };

  const addRecentSearch = (keyword: string) => {
    const trimmed = keyword.trim();
    if (!trimmed) return;

    const withoutDup = recentSearches.filter((item) => item.keyword !== trimmed);
    save(
      [{ keyword: trimmed, searchedAt: new Date().toISOString() }, ...withoutDup].slice(
        0,
        MAX_RECENT_SEARCH_COUNT
      )
    );
  };

  const removeRecentSearch = (keyword: string) =>
    save(recentSearches.filter((item) => item.keyword !== keyword));

  const clearRecentSearch = () => save([]);

  return { recentSearches, addRecentSearch, removeRecentSearch, clearRecentSearch };
};

export default useRecentPlaceSearch;
