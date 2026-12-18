import { useTranslations } from "next-intl";
import { RECOMMENDED_KEYWORD_KEYS } from "../../PlaceSearchDropdownTypes";

/**
 * 드롭다운 아래쪽의 "이런 곳을 많이 찾아요" 추천 검색어 칩 목록입니다.
 *
 * @remarks
 * - 칩을 누르면 칩에 보이는 검색어로 `onSelect`를 호출합니다.
 * - 칩에 `data-search-dropdown-item`이 붙어 있어 위·아래 방향키 이동 대상이 됩니다.
 *
 * @param onSelect - 추천 검색어를 눌렀을 때 실행할 함수
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <RecommendedKeywords onSelect={(keyword) => search(keyword)} />
 * ```
 */
const RecommendedKeywords = ({ onSelect }: { onSelect: (keyword: string) => void }) => {
  const t = useTranslations("PlaceSearchDropdown");

  return (
    // TODO(수현): 확인 필요 - Figma 구역 구분선(#eef0ef)은 대응하는 테두리 토큰이 없어 값을 그대로 쓴다.
    <section className="flex flex-col gap-3 border-t border-[#eef0ef] px-5 pb-5 pt-4">
      <h3 className="text-caption1-medium text-neutral-strong-placeholder">
        {t("recommendTitle")}
      </h3>
      <ul className="flex flex-wrap gap-2">
        {RECOMMENDED_KEYWORD_KEYS.map((key) => {
          const keyword = t(`recommended.${key}`);

          return (
            <li key={key}>
              {/* TODO(수현): 확인 필요 - Figma 칩 테두리(#e4e4e4)는 대응하는 테두리 토큰이 없어 원시 팔레트 flatGray-50을 쓴다. */}
              <button
                type="button"
                data-search-dropdown-item
                onClick={() => onSelect(keyword)}
                className="h-8 rounded-full border border-flatGray-50 bg-white px-3 text-caption1-semibold text-neutral-strong-default outline-none hover:bg-fill-neutral-strong-hover focus-visible:bg-fill-neutral-strong-hover"
              >
                {keyword}
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default RecommendedKeywords;
