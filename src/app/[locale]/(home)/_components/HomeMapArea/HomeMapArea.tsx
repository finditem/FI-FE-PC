import { useTranslations } from "next-intl";

/**
 * 메인홈 오른쪽 지도 영역의 자리입니다.
 *
 * @remarks
 * - 네이버 지도 설정이 아직 없어 회색 배경과 안내 문구만 보여 줍니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <HomeMapArea />
 * ```
 */
const HomeMapArea = () => {
  const t = useTranslations("HomeMapArea");

  // TODO(수현): 네이버 지도를 옮길 때 FI-FE의 MainNaverMap으로 지도, 핀, 지도 위 필터 칩, 내 위치·확대 버튼을 붙인다.
  return (
    <section
      aria-label={t("ariaLabel")}
      className="flex-1 bg-layout_2depth text-body1-medium text-labelsVibrant-secondary flex-center"
    >
      {t("placeholder")}
    </section>
  );
};

export default HomeMapArea;
