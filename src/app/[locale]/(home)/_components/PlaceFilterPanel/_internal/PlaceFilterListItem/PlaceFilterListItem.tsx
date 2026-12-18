import Image from "next/image";
import { useTranslations } from "next-intl";
import { Icon } from "@/components";
import { cn } from "@/utils";
import { PLACE_STATUS_LABEL_KEY, PLACE_STATUS_STYLE } from "../../../../_constants/HOME_CONST";
import type { HomePlace } from "../../../../_types/HomePlace";

/**
 * 장소 목록의 한 줄입니다. 썸네일, 이름, 주소, 역 거리, 운영 상태와 운영 기간·시간, 찜 버튼을 보여 줍니다. `<ul>` 안에서 사용합니다.
 *
 * @remarks
 * - 팝업은 달력 아이콘을, 카페·맛집은 시계 아이콘을 운영 기간·시간 앞에 붙입니다.
 * - 운영 상태 문구 키는 `HomePlaceCard`와 같이 `PLACE_STATUS_LABEL_KEY`를 따릅니다.
 * - 찜 버튼은 아직 API가 없어 누름 상태만 표시합니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <ul>
 *   <PlaceFilterListItem place={place} />
 * </ul>
 * ```
 */
const PlaceFilterListItem = ({ place }: { place: HomePlace }) => {
  const t = useTranslations("PlaceFilterListItem");
  const {
    name,
    type,
    address,
    station,
    stationDistanceMeters,
    operationStatus,
    schedule,
    thumbnailUrl,
    isFavorite,
  } = place;

  return (
    // Figma는 아래 구분선을 항목 안쪽에 그려 높이가 122px이므로, 아래 여백을 구분선 1px만큼 줄인다.
    <li className="flex items-center gap-2.5 border-b border-divider-default pb-[15px]">
      {/* Figma 썸네일 배경(#f2f2f2)은 대응하는 토큰이 없어 값을 그대로 쓴다. */}
      <div className="relative size-[106px] shrink-0 overflow-hidden rounded-2xl bg-[#f2f2f2]">
        {thumbnailUrl && <Image src={thumbnailUrl} alt="" fill className="object-cover" />}
      </div>

      <div className="flex h-[106px] min-w-0 flex-1 flex-col justify-between">
        <div className="flex min-w-0 flex-col">
          <p className="truncate text-body1-semibold text-black">{name}</p>
          <p className="truncate text-caption2-medium text-layout-body-default">{address}</p>
        </div>

        <div className="flex flex-col gap-1.5">
          <p className="flex items-center gap-1 text-caption1-medium">
            <Icon name="PlaceMarker" size={16} className="shrink-0" />
            <span className="text-layout-header-default">{station}</span>
            <span aria-hidden className="text-labelsVibrant-primary">
              ·
            </span>
            <span className="text-flatGreen-600">
              {t("distanceMeters", { distance: stationDistanceMeters })}
            </span>
          </p>
          <div className="flex items-center gap-1.5">
            <span
              className={cn(
                "h-5 shrink-0 rounded-full px-2 text-caption2-semibold flex-center",
                PLACE_STATUS_STYLE[operationStatus]
              )}
            >
              {t(PLACE_STATUS_LABEL_KEY[operationStatus])}
            </span>
            <span className="flex items-center gap-1 whitespace-nowrap text-caption1-medium text-labelsVibrant-primary">
              <Icon name={type === "POPUP" ? "PlaceCalendar" : "PlaceClock"} size={12} />
              {schedule}
            </span>
          </div>
        </div>
      </div>

      {/* TODO(수현): 장소 API를 옮길 때 FI-FE의 usePlaceFavorite로 찜 추가·해제를 연결한다. */}
      <button
        type="button"
        aria-pressed={isFavorite}
        aria-label={t("favoriteAriaLabel", { name })}
        className="size-11 shrink-0 flex-center"
      >
        <Icon name={isFavorite ? "PlaceHeartActive" : "PlaceHeart"} size={24} />
      </button>
    </li>
  );
};

export default PlaceFilterListItem;
