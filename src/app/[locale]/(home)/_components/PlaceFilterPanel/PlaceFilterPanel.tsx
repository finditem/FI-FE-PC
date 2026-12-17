import { useTranslations } from "next-intl";
import PlaceFilterListItem from "./_internal/PlaceFilterListItem/PlaceFilterListItem";
import type { PlaceFilterValue } from "../../_constants/HOME_CONST";
import type { HomePlace } from "../../_types/HomePlace";

interface PlaceFilterPanelProps {
  /** 지도 위에서 고른 장소 칩. 제목과 개수 문구가 이 값에 따라 바뀝니다. */
  placeValue: PlaceFilterValue;
  /** 보여 줄 장소 목록. 고른 종류의 장소만 넘깁니다. */
  places: readonly HomePlace[];
}

/**
 * 지도 위 팝업, 카페, 맛집 칩을 눌렀을 때 왼쪽 패널에 보여 주는 장소 목록입니다.
 *
 * @remarks
 * - 제목과 개수 문구가 있는 상단은 고정되고, 아래 장소 목록만 스크롤됩니다.
 * - 너비는 홈 왼쪽 패널과 같은 634px(목록 620px + 스크롤바 14px)입니다.
 * - 장소가 없으면 목록 자리에 안내 문구를 보여 줍니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <PlaceFilterPanel placeValue="popup" places={popupPlaces} />
 * ```
 */
const PlaceFilterPanel = ({ placeValue, places }: PlaceFilterPanelProps) => {
  const t = useTranslations("PlaceFilterPanel");

  return (
    <section className="flex h-full w-[634px] shrink-0 flex-col">
      <div className="shrink-0 bg-white px-10 pb-6 pt-10">
        <h2 className="text-h1-bold text-labelsVibrant-primary">{t(`${placeValue}Title`)}</h2>
        <p className="mt-2 text-body2-medium text-labelsVibrant-secondary">
          {t(`${placeValue}Count`, { count: places.length })}
        </p>
      </div>

      {/* TODO(수현): 장소 API를 옮길 때 FI-FE의 useNeighborhoodPlaces로 종류별 장소를 불러오고 로딩·오류 상태를 붙인다. */}
      <div className="min-h-0 flex-1 overflow-y-scroll pc-scrollbar">
        {places.length > 0 ? (
          <ul className="flex w-[620px] flex-col gap-4 px-10 pb-10">
            {places.map((place) => (
              <PlaceFilterListItem key={place.placeId} place={place} />
            ))}
          </ul>
        ) : (
          <p className="w-[620px] py-6 text-center text-body2-medium text-layout-body-default">
            {t("empty")}
          </p>
        )}
      </div>
    </section>
  );
};

export default PlaceFilterPanel;
