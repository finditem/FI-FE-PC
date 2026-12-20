"use client";

import { KeyboardEvent, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/utils";
import RecentSearchItem from "../RecentSearchItem/RecentSearchItem";
import SearchResultItem from "../SearchResultItem/SearchResultItem";
import KeyboardGuide from "./_internal/KeyboardGuide/KeyboardGuide";
import RecommendedKeywords from "./_internal/RecommendedKeywords/RecommendedKeywords";
import SearchGuide from "./_internal/SearchGuide/SearchGuide";
import { PLACE_SEARCH_TABS } from "./PlaceSearchDropdownTypes";
import type { PlaceSearchResult, PlaceSearchTab, RecentSearch } from "./PlaceSearchDropdownTypes";

/**
 * 장소 검색창 아래에 펼치는 데스크탑 검색 드롭다운입니다. Figma Input 섹션 Search box의 `장소 검색 드롭다운`을 따릅니다.
 *
 * @remarks
 * - 위에서부터 본문, "이런 곳을 많이 찾아요" 추천 검색어, 키보드 안내 순서로 그립니다. 본문은 상황에 따라 바뀝니다.
 *   - `isOutOfArea`이면 검색어가 성수 지역 밖이라는 안내를 보여 줍니다.
 *   - 검색어가 비어 있으면 최근 검색 목록을, 최근 검색 기록도 없으면 기록이 없다는 안내를 보여 줍니다.
 *   - 검색어가 있으면 주소·장소 탭과 선택한 탭의 결과 목록을 보여 줍니다. 탭 선택은 컴포넌트 안에서 관리합니다.
 * - 결과·최근 검색어·추천 검색어를 누르면 그 값으로 `onSelect`를 호출합니다. 검색 실행과 최근 검색어 저장은 사용하는 쪽에서 처리합니다.
 * - 드롭다운 안에 포커스가 있을 때 위·아래 방향키로 항목 사이를 이동하고, Enter로 선택하며, Esc로 `onClose`를 호출합니다.
 *   검색창에서 방향키로 드롭다운에 들어오게 하려면 검색창의 keydown에서 첫 `[data-search-dropdown-item]`에 포커스를 옮깁니다.
 *
 * @author suhyeon
 */

interface PlaceSearchDropdownProps {
  /** 검색창에 입력된 검색어 */
  keyword: string;
  /** 최신순 최근 검색 목록 */
  recentSearches: readonly RecentSearch[];
  /** 주소 탭 검색 결과 */
  addressResults: readonly PlaceSearchResult[];
  /** 장소 탭 검색 결과 */
  placeResults: readonly PlaceSearchResult[];
  /** 검색어가 성수 지역 밖인지 여부 (default: false) */
  isOutOfArea?: boolean;
  /** 결과, 최근 검색어, 추천 검색어를 눌렀을 때 실행할 함수 */
  onSelect: (value: string) => void;
  /** 최근 검색어의 X를 눌렀을 때 실행할 함수 */
  onRemoveRecent: (keyword: string) => void;
  /** "전체 삭제"를 눌렀을 때 실행할 함수 */
  onClearRecent: () => void;
  /** Esc를 눌렀을 때 실행할 함수 */
  onClose: () => void;
  /** 추가 클래스 */
  className?: string;
}

/**
 * @example
 * ```tsx
 * {isFocused && (
 *   <PlaceSearchDropdown
 *     keyword={keyword}
 *     recentSearches={recentSearches}
 *     addressResults={addressResults}
 *     placeResults={placeResults}
 *     onSelect={handleSearch}
 *     onRemoveRecent={removeRecentSearch}
 *     onClearRecent={clearRecentSearch}
 *     onClose={() => setIsFocused(false)}
 *     className="absolute left-0 top-full mt-2"
 *   />
 * )}
 * ```
 */

// ISO 8601 시각에서 월과 일만 `MM.DD`로 꺼낸다.
const formatSearchedAt = (searchedAt: string) => searchedAt.slice(5, 10).replace("-", ".");

const PlaceSearchDropdown = ({
  keyword,
  recentSearches,
  addressResults,
  placeResults,
  isOutOfArea = false,
  onSelect,
  onRemoveRecent,
  onClearRecent,
  onClose,
  className,
}: PlaceSearchDropdownProps) => {
  const t = useTranslations("PlaceSearchDropdown");
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<PlaceSearchTab>("address");

  const hasKeyword = keyword.trim().length > 0;
  const results = activeTab === "address" ? addressResults : placeResults;

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
      return;
    }
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;

    const items = Array.from(
      rootRef.current?.querySelectorAll<HTMLElement>("[data-search-dropdown-item]") ?? []
    );
    if (items.length === 0) return;

    e.preventDefault();
    const current = items.indexOf(document.activeElement as HTMLElement);
    const next =
      e.key === "ArrowDown"
        ? (current + 1) % items.length
        : (current <= 0 ? items.length : current) - 1;
    items[next].focus();
  };

  const renderBody = () => {
    if (isOutOfArea) return <SearchGuide keyword={keyword.trim()} />;

    if (!hasKeyword) {
      if (recentSearches.length === 0) return <SearchGuide />;

      return (
        <section className="pb-6 pt-[18px]">
          <div className="mb-2.5 flex items-center justify-between px-5 text-body2-regular">
            <h3 className="text-neutral-strong-placeholder">{t("recentTitle")}</h3>
            <button type="button" onClick={onClearRecent} className="text-labelsVibrant-secondary">
              {t("clearAll")}
            </button>
          </div>
          <ul className="flex flex-col gap-1 px-3">
            {recentSearches.map((item) => (
              <RecentSearchItem
                key={item.keyword}
                keyword={item.keyword}
                date={formatSearchedAt(item.searchedAt)}
                onSelect={() => onSelect(item.keyword)}
                onRemove={() => onRemoveRecent(item.keyword)}
              />
            ))}
          </ul>
        </section>
      );
    }

    return (
      <>
        {/* TODO(수현): 확인 필요 - Figma 탭 아래 구분선(#eef0ef)은 대응하는 테두리 토큰이 없어 값을 그대로 쓴다. */}
        <div role="tablist" className="flex border-b border-[#eef0ef]">
          {PLACE_SEARCH_TABS.map((tab) => {
            const isActive = tab === activeTab;

            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "relative h-11 w-[66px]",
                  isActive
                    ? "text-body2-semibold text-labelsVibrant-primary"
                    : "text-body2-medium text-labelsVibrant-secondary"
                )}
              >
                {t(`tabs.${tab}`)}
                {isActive && (
                  <span className="absolute bottom-0 left-1/2 h-0.5 w-[30px] -translate-x-1/2 bg-fill-brand-strong-default" />
                )}
              </button>
            );
          })}
        </div>
        <ul role="tabpanel" className="flex flex-col gap-1 p-2.5">
          {results.map((item) => (
            <SearchResultItem
              key={item.id}
              type={activeTab}
              title={item.title}
              address={item.address}
              distance={item.distance}
              onSelect={() => onSelect(item.title)}
            />
          ))}
        </ul>
      </>
    );
  };

  return (
    // TODO(수현): 확인 필요 - Figma 그림자 값을 읽을 수 없어 내보낸 이미지에서 잰 값이다. 시안 값을 받으면 바꾼다.
    <div
      ref={rootRef}
      onKeyDown={handleKeyDown}
      className={cn(
        "w-[450px] overflow-hidden rounded-2xl bg-white shadow-[0_4px_24px_rgba(0,0,0,0.08)]",
        className
      )}
    >
      {renderBody()}
      <RecommendedKeywords onSelect={onSelect} />
      <KeyboardGuide />
    </div>
  );
};

export default PlaceSearchDropdown;
