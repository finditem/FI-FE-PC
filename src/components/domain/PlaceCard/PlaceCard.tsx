import Image from "next/image";
import { useTranslations } from "next-intl";
import { Icon } from "@/components/common";
import { PLACE_STATUS_LABEL_KEY, PLACE_STATUS_STYLE } from "@/constants/PLACE_STATUS";
import type { Place } from "@/types/PlaceTypes";
import { cn } from "@/utils";
import PlaceFavoriteButton from "./_internal/PlaceFavoriteButton/PlaceFavoriteButton";

/**
 * 장소(팝업, 카페, 맛집) 카드입니다. 홈의 동네 장소와 마이페이지의 찜한 장소에서 씁니다. 썸네일 위에 운영 상태와 찜 버튼을, 아래에 이름, 주소, 역 거리, 운영 기간·시간을 보여 줍니다.
 *
 * @remarks
 * - 팝업은 달력 아이콘과 운영 기간을, 카페·맛집은 시계 아이콘과 운영 시간을 보여 줍니다. 아직 열지 않은 장소는 오픈 시각을 보여 줍니다.
 * - 장소 정보 마커와 시계는 Figma에서 PNG 2배로 내보낸 뒤 무손실 WebP로 바꾼 이미지를 씁니다.
 * - 찜 버튼은 `PlaceFavoriteButton`이 맡고, 아직 API가 없어 화면 안에서만 상태를 바꿉니다.
 *
 * @author suhyeon
 */

interface PlaceCardProps {
  /** 보여 줄 장소 */
  place: Place;
  /** 이름 아래 주소를 보여 줄지 여부 (default: true) */
  showAddress?: boolean;
  /** 찜 버튼을 눌러 찜 여부가 바뀐 뒤 실행할 함수 */
  onFavoriteChange?: (isFavorite: boolean) => void;
}

/**
 * @example
 * ```tsx
 * <PlaceCard place={place} />
 * <PlaceCard place={place} showAddress={false} onFavoriteChange={handleFavoriteChange} />
 * ```
 */
const PlaceCard = ({ place, showAddress = true, onFavoriteChange }: PlaceCardProps) => {
  const t = useTranslations("PlaceCard");
  const {
    name,
    type,
    address,
    station,
    stationDistanceMeters,
    operationStatus,
    schedule,
    openAt,
    thumbnailUrl,
    isFavorite,
  } = place;

  return (
    <article className="flex w-[216px] shrink-0 flex-col gap-4 whitespace-normal">
      {/* Figma 썸네일 배경(#f2f2f2)은 대응하는 토큰이 없어 값을 그대로 쓴다. */}
      <div className="relative h-[196px] w-full overflow-hidden rounded-[10px] bg-[#f2f2f2]">
        {thumbnailUrl && <Image src={thumbnailUrl} alt="" fill className="object-cover" />}
        <span
          className={cn(
            "absolute left-4 top-4 h-6 rounded-full px-[9px] text-caption1-semibold flex-center",
            PLACE_STATUS_STYLE[operationStatus]
          )}
        >
          {t(PLACE_STATUS_LABEL_KEY[operationStatus])}
        </span>
        <PlaceFavoriteButton name={name} isFavorite={isFavorite} onChange={onFavoriteChange} />
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex w-[153px] flex-col gap-1">
          <h3 className="truncate text-h3-semibold font-bold text-layout-header-default">{name}</h3>
          {showAddress && (
            <p className="truncate text-caption1-medium text-layout-body-default">{address}</p>
          )}
        </div>
        <div className="flex items-center gap-3">
          <span className="flex shrink-0 items-center gap-1 whitespace-nowrap text-body2-regular text-layout-header-default">
            <Image src="/main/place-marker.webp" alt="" width={20} height={20} />
            {t("distance", { station, distance: stationDistanceMeters })}
          </span>
          <span className="flex shrink-0 items-center gap-1 whitespace-nowrap text-body2-medium text-labelsVibrant-primary">
            {type === "POPUP" ? (
              <Icon name="PlaceCalendar" size={20} />
            ) : (
              <Image src="/main/place-stopwatch.webp" alt="" width={20} height={20} />
            )}
            {openAt ? t("openAt", { time: openAt }) : schedule}
          </span>
        </div>
      </div>
    </article>
  );
};

export default PlaceCard;
