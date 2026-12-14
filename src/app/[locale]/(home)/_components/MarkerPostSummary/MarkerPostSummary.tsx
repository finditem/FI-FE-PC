import { useTranslations } from "next-intl";
import { Filter } from "@/components";
import MarkerPostSummarySkeleton from "./_internal/MarkerPostSummarySkeleton/MarkerPostSummarySkeleton";

/**
 * 지도에서 게시글 마커를 눌렀을 때 왼쪽 패널에 보여 주는 마커 게시글 요약입니다.
 *
 * @remarks
 * - 제목, 부제, 모두보기·카테고리 필터가 있는 상단은 고정되고, 아래 게시글 목록만 스크롤됩니다.
 * - 마커 게시글 요약 API가 아직 없어 게시글 자리에 로딩 스켈레톤만 보여 줍니다.
 * - 너비는 홈 왼쪽 패널과 같은 634px(목록 620px + 스크롤바 14px)입니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <MarkerPostSummary />
 * ```
 */
const MarkerPostSummary = () => {
  const t = useTranslations("MarkerPostSummary");

  return (
    <section className="flex h-full w-[634px] shrink-0 flex-col">
      <div className="shrink-0 bg-white px-10 pb-2 pt-10">
        <h2 className="text-h1-bold text-labelsVibrant-primary">{t("title")}</h2>
        <p className="mt-2 text-body2-medium text-labelsVibrant-secondary">{t("description")}</p>
        {/* TODO(수현): 마커 게시글 요약 API를 옮길 때 모두보기 선택과 카테고리 드롭다운을 연결한다. */}
        <div className="mt-4 flex gap-2">
          <Filter size="small" ariaLabel={t("all")} onSelected={false}>
            {t("all")}
          </Filter>
          <Filter
            size="small"
            ariaLabel={t("category")}
            onSelected={false}
            icon={{ name: "ChevronDown" }}
            iconPosition="trailing"
          >
            {t("category")}
          </Filter>
        </div>
      </div>

      {/* TODO(수현): 마커 게시글 요약 API를 옮길 때 불러오는 동안만 스켈레톤을 보이고, 게시글 카드와 빈 화면을 그린다. */}
      <ul
        aria-busy={true}
        aria-label={t("loadingLabel")}
        className="min-h-0 flex-1 overflow-y-scroll pc-scrollbar"
      >
        <MarkerPostSummarySkeleton />
      </ul>
    </section>
  );
};

export default MarkerPostSummary;
