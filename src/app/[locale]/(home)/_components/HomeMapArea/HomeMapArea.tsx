import { useTranslations } from "next-intl";
import { Icon } from "@/components";
import { cn } from "@/utils";
import HomeMapFilterChips from "../HomeMapFilterChips/HomeMapFilterChips";

/**
 * 메인홈 오른쪽 지도 영역의 자리입니다.
 *
 * @remarks
 * - 네이버 지도 설정이 아직 없어 회색 배경과 안내 문구만 보여 줍니다.
 * - 왼쪽 위에 분실물, 발견물, 팝업, 카페, 맛집 칩을 띄웁니다. 로딩 중에는 Figma 로딩 화면처럼 칩을 그리지 않습니다.
 * - `isLoading`이면 Figma 로딩 화면처럼 흰 배경 가운데에 로딩 아이콘과 "페이지 로딩 중..." 문구를 보여 줍니다.
 *
 * @param isLoading - 지도 영역을 로딩 상태로 그릴지 여부 (default: false)
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <HomeMapArea />
 * <HomeMapArea isLoading />
 * ```
 */
const HomeMapArea = ({ isLoading = false }: { isLoading?: boolean }) => {
  const t = useTranslations("HomeMapArea");

  // TODO(수현): 네이버 지도를 옮길 때 FI-FE의 MainNaverMap으로 지도, 핀, 내 위치·확대 버튼을 붙인다.
  return (
    <section
      aria-label={t("ariaLabel")}
      aria-busy={isLoading}
      className={cn("relative flex-1 flex-center", isLoading ? "bg-white" : "bg-layout_2depth")}
    >
      {isLoading ? (
        <div role="status" className="gap-5 flex-col-center">
          <Icon name="Loading" size={30} className="animate-spin" />
          <span className="text-h2-bold text-layout-header-default">{t("loading")}</span>
        </div>
      ) : (
        <>
          <HomeMapFilterChips />
          <span className="text-body1-medium text-labelsVibrant-secondary">{t("placeholder")}</span>
        </>
      )}
    </section>
  );
};

export default HomeMapArea;
