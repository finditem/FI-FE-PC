import type { ComponentProps } from "react";
import { useTranslations } from "next-intl";
import { Icon } from "@/components";
import { cn } from "@/utils";
import HomeMapFilterChips from "../HomeMapFilterChips/HomeMapFilterChips";
import PlacePin from "./_internal/PlacePin/PlacePin";

/** 지도 영역에 띄울 장소 핀 하나의 값입니다. `PlacePin`의 props와 같습니다. */
type HomeMapPlacePin = { placeId: number } & ComponentProps<typeof PlacePin>;

interface HomeMapAreaProps {
  /** 지도 영역을 로딩 상태로 그릴지 여부 (default: false) */
  isLoading?: boolean;
  /** 지도가 없는 동안 임시로 띄울 장소 핀 (default: []) */
  placePins?: readonly HomeMapPlacePin[];
}

/**
 * 메인홈 오른쪽 지도 영역의 자리입니다.
 *
 * @remarks
 * - 네이버 지도 설정이 아직 없어 회색 배경과 안내 문구만 보여 줍니다.
 * - 왼쪽 위에 분실물, 발견물, 팝업, 카페, 맛집 칩을 띄웁니다. 로딩 중에는 Figma 로딩 화면처럼 칩을 그리지 않습니다.
 * - `isLoading`이면 Figma 로딩 화면처럼 흰 배경 가운데에 로딩 아이콘과 "페이지 로딩 중..." 문구를 보여 줍니다.
 * - 지도가 없는 동안 `placePins`를 지도 영역 안 고정 위치에 장소 핀으로 띄워, 핀을 눌러 장소 선택 화면을 확인할 수 있게 합니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <HomeMapArea placePins={placePins} />
 * <HomeMapArea isLoading />
 * ```
 */
const HomeMapArea = ({ isLoading = false, placePins = [] }: HomeMapAreaProps) => {
  const t = useTranslations("HomeMapArea");

  // TODO(수현): 네이버 지도를 옮길 때 FI-FE의 MainNaverMap으로 지도, 핀, 내 위치·확대 버튼을 붙인다.
  return (
    <section
      aria-label={t("ariaLabel")}
      aria-busy={isLoading}
      className={cn(
        "relative flex-1 overflow-hidden flex-center",
        isLoading ? "bg-white" : "bg-layout_2depth"
      )}
    >
      {isLoading ? (
        <div role="status" className="gap-5 flex-col-center">
          <Icon name="Loading" size={30} className="animate-spin" />
          <span className="text-h2-bold text-layout-header-default">{t("loading")}</span>
        </div>
      ) : (
        <>
          <HomeMapFilterChips />
          {placePins.map(({ placeId, ...pin }) => (
            <PlacePin key={placeId} {...pin} />
          ))}
          <span className="text-body1-medium text-labelsVibrant-secondary">{t("placeholder")}</span>
        </>
      )}
    </section>
  );
};

export default HomeMapArea;
