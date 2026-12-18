import { useTranslations } from "next-intl";
import Icon from "../../../Icon/Icon";

/**
 * 드롭다운에 보여 줄 목록이 없을 때의 안내입니다. 최근 검색 기록이 없을 때와 검색어가 성수 지역 밖일 때 두 가지를 그립니다.
 *
 * @param keyword - 성수 지역 밖 안내에 넣을 검색어. 없으면 최근 검색 기록이 없다는 안내를 그립니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <SearchGuide />
 * <SearchGuide keyword="사당" />
 * ```
 */
const SearchGuide = ({ keyword }: { keyword?: string }) => {
  const t = useTranslations("PlaceSearchDropdown");

  return (
    <div role="status" className="gap-3 px-6 py-[34px] text-center flex-col-center">
      <span className="size-10 rounded-full bg-fill-neutral-strong-default flex-center">
        <Icon name="Clock" size={20} />
      </span>
      <span className="flex flex-col gap-1">
        {/* TODO(수현): 확인 필요 - Figma 안내 제목(16px/700/24px)은 대응하는 타이포 토큰(body1-bold 등)이 없어 값을 그대로 쓴다. */}
        <strong className="text-base font-bold leading-6 text-labelsVibrant-primary">
          {keyword ? t("outOfAreaTitle", { keyword }) : t("emptyTitle")}
        </strong>
        {keyword && (
          <span className="whitespace-pre-line text-caption1-regular text-labelsVibrant-secondary">
            {t("outOfAreaDescription")}
          </span>
        )}
      </span>
    </div>
  );
};

export default SearchGuide;
