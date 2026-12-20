"use client";

import { KeyboardEvent, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { PlaceSearchDropdown, SearchBar } from "@/components/common";
import { usePopoverOutsideClose, useRecentPlaceSearch } from "@/hooks";
import { MOCK_PLACE_SEARCH_ADDRESSES } from "@/mock/data";

// 띄어쓰기를 무시하고 비교하도록 공백을 모두 뺀다.
const removeSpaces = (value: string) => value.replace(/\s/g, "");

/**
 * 헤더의 위치 검색창입니다. 검색창에 포커스하면 아래에 검색 드롭다운을 열고 나머지 화면을 어둡게 덮습니다. Figma 메인홈 FNC-003(위치 검색)을 따릅니다.
 *
 * @remarks
 * - 검색어가 없으면 최근 검색 목록을, 최근 검색 기록도 없으면 기록이 없다는 안내를 보여 줍니다(FNC-003, FNC-003-3).
 * - 검색어를 입력하면 그 글자가 들어간 주소를 자동 완성 목록으로 보여 주고, 맞는 주소가 없으면 드롭다운을 닫아 둡니다(FNC-003-2).
 * - 주소나 최근 검색어를 고르거나 Enter를 누르면 최근 검색에 저장하고 그 위치로 홈 화면을 엽니다.
 * - 검색창에서 아래 방향키를 누르면 드롭다운 첫 항목으로 포커스를 옮기고, Esc나 바깥(딤 포함)을 누르면 닫습니다.
 * - 헤더의 `backdrop-blur` 때문에 헤더 안의 `fixed` 요소는 헤더 기준으로 놓이므로, 딤은 `body`로 포털을 띄워 헤더 아래 화면만 덮습니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <HeaderSearch />
 * ```
 */
const HeaderSearch = () => {
  const t = useTranslations("Header");
  const router = useRouter();
  const { recentSearches, addRecentSearch, removeRecentSearch, clearRecentSearch } =
    useRecentPlaceSearch();
  const [keyword, setKeyword] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const anchorRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const close = () => setIsOpen(false);

  usePopoverOutsideClose(isOpen, anchorRef, dropdownRef, close);

  // TODO(수현): 주소 검색 API(VWorld)를 옮길 때 mock 대신 검색 결과를 보여 준다.
  const trimmedKeyword = removeSpaces(keyword);
  const addressResults = trimmedKeyword
    ? MOCK_PLACE_SEARCH_ADDRESSES.filter((address) =>
        removeSpaces(address).includes(trimmedKeyword)
      ).map((address) => ({ id: address, title: address }))
    : [];
  const isDropdownVisible = isOpen && (!trimmedKeyword || addressResults.length > 0);

  const search = (value: string) => {
    const trimmed = value.trim();
    if (!trimmed) return;

    addRecentSearch(trimmed);
    setKeyword(trimmed);
    close();
    // TODO(수현): 홈 검색 후 화면(FNC-003-4)을 옮길 때 `search` 값으로 지도와 목록을 갱신한다.
    router.push(`/?search=${encodeURIComponent(trimmed)}`);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") {
      close();
      return;
    }
    if (e.key !== "ArrowDown" || !isDropdownVisible) return;

    const firstItem = dropdownRef.current?.querySelector<HTMLElement>(
      "[data-search-dropdown-item]"
    );
    if (!firstItem) return;

    e.preventDefault();
    firstItem.focus();
  };

  return (
    <div className="relative">
      <div ref={anchorRef}>
        <SearchBar
          label={t("searchLabel")}
          placeholder={t("searchPlaceholder")}
          value={keyword}
          onValueChange={(value) => {
            setKeyword(value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          onSearch={search}
        />
      </div>

      {isDropdownVisible && (
        <div ref={dropdownRef} className="absolute left-0 top-[calc(100%+13px)]">
          <PlaceSearchDropdown
            variant="compact"
            keyword={keyword}
            recentSearches={recentSearches}
            addressResults={addressResults}
            placeResults={[]}
            onSelect={search}
            onRemoveRecent={removeRecentSearch}
            onClearRecent={clearRecentSearch}
            onClose={close}
          />
        </div>
      )}

      {isOpen &&
        createPortal(
          // TODO(수현): 확인 필요 - Figma 검색 배경 딤(#333333, 66%)은 대응하는 bg 토큰이 없어(dimTransparent는 검정 50%) 값을 그대로 쓴다.
          <div
            aria-hidden="true"
            className="fixed inset-x-0 bottom-0 top-20 z-30 bg-[#333333]/[0.66]"
          />,
          document.body
        )}
    </div>
  );
};

export default HeaderSearch;
