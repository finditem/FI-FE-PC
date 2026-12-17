import { useState } from "react";
import { useTranslations } from "next-intl";
import { Icon } from "@/components";
import { MOCK_LIST_REGION_SUGGESTIONS } from "@/mock/data";

/**
 * 필터 패널의 지역 섹션입니다. 지역명을 입력하면 검색창 아래에 추천 지역이 뜨고, 고른 지역은 검색창 아래 칩으로 보여 줍니다.
 *
 * @remarks
 * - 추천 지역 목록은 다음 섹션 위에 겹쳐 뜨고, 지역을 고르면 검색어를 비우고 목록을 닫습니다.
 * - 검색어가 있을 때만 검색창 오른쪽에 지우기 버튼을 보여 줍니다.
 * - 칩의 X 버튼을 누르면 지역 필터를 지웁니다.
 *
 * @param region - 지금 고른 지역. 비어 있으면 칩을 숨깁니다.
 * @param onChange - 지역을 고르거나 지울 때 호출합니다. 지우면 빈 문자열을 넘깁니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <FilterRegionSearch region={filters.region} onChange={(region) => setFilters((prev) => ({ ...prev, region }))} />
 * ```
 */
const FilterRegionSearch = ({
  region,
  onChange,
}: {
  region: string;
  onChange: (region: string) => void;
}) => {
  const t = useTranslations("ListFilterPanel");
  const [keyword, setKeyword] = useState("");

  // TODO(수현): 지역 검색 API(VWorld)를 옮길 때 mock 대신 검색 결과를 보여 준다.
  const trimmedKeyword = keyword.trim();
  const suggestions = trimmedKeyword
    ? MOCK_LIST_REGION_SUGGESTIONS.filter((item) => item.includes(trimmedKeyword))
    : [];

  const selectRegion = (item: string) => {
    onChange(item);
    setKeyword("");
  };

  return (
    <>
      <section className="flex flex-col gap-3">
        <h3 className="text-body1-semibold text-layout-body-default">{t("field.region")}</h3>
        <div className="relative">
          <label className="flex h-12 items-center gap-2 rounded-[10px] px-5 bg-fill-neutral-subtle-default">
            <Icon name="Search" size={16} className="shrink-0 text-layout-body-default" />
            <span className="sr-only">{t("regionLabel")}</span>
            <input
              type="text"
              value={keyword}
              onChange={(event) => setKeyword(event.target.value)}
              placeholder={t("regionPlaceholder")}
              className="min-w-0 flex-1 bg-[transparent] text-body1-regular text-labelsVibrant-primary outline-none placeholder:text-neutral-normal-placeholder"
            />
            {keyword && (
              <button
                type="button"
                aria-label={t("clearRegionKeyword")}
                onClick={() => setKeyword("")}
                className="size-6 shrink-0 flex-center"
              >
                <Icon name="XCircleFilled" size={20} />
              </button>
            )}
          </label>

          {suggestions.length > 0 && (
            <ul className="absolute inset-x-0 top-[calc(100%+4px)] z-10 rounded-[10px] bg-white p-3 shadow-[0_4px_8px_rgba(0,0,0,0.08),0_0_2px_rgba(0,0,0,0.05)]">
              {suggestions.map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    onClick={() => selectRegion(item)}
                    className="h-[60px] w-full rounded px-3 text-left text-body2-medium text-neutralInversed-normal-default hover:bg-fill-neutralInversed-normal-hover"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {region && (
        <div className="flex h-9 w-fit items-center gap-2 rounded-full px-4 text-white bg-fill-neutralInversed-normal-enteredSelected">
          <span className="text-body2-medium">{region}</span>
          <button
            type="button"
            aria-label={t("removeRegion", { region })}
            onClick={() => onChange("")}
            className="flex-center"
          >
            <Icon name="X01" size={14} />
          </button>
        </div>
      )}
    </>
  );
};

export default FilterRegionSearch;
