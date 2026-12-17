import LostFindActions from "../LostFindActions/LostFindActions";
import NeighborhoodItemSection from "../NeighborhoodItemSection/NeighborhoodItemSection";
import NeighborhoodPlaceSection from "../NeighborhoodPlaceSection/NeighborhoodPlaceSection";
import PoliceBanner from "../PoliceBanner/PoliceBanner";
import type { HomeItem } from "../../_types/HomeItem";
import type { HomePlace } from "../../_types/HomePlace";

interface HomeSidePanelProps {
  /** 동네 분실물 보관함에 보여 줄 게시글 목록. 넘기지 않으면 스켈레톤 카드를 그립니다. */
  items?: readonly HomeItem[];
  /** 동네 장소 섹션에 보여 줄 장소 목록. 넘기지 않으면 스켈레톤 카드를 그립니다. */
  places?: readonly HomePlace[];
}

/**
 * 메인홈 왼쪽 패널입니다. 분실·발견 카드, 동네 분실물 보관함, 경찰청 배너, 동네 장소를 세로로 쌓고 패널 안에서만 스크롤합니다.
 *
 * @remarks
 * - 너비는 634px(목록 620px + 스크롤바 14px)입니다.
 * - 목록을 넘기지 않으면 섹션 제목과 칩은 그대로 두고 카드 자리만 스켈레톤으로 그려, `loading.tsx`에서 같은 틀로 로딩 화면을 보여 줍니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <HomeSidePanel items={items} places={places} />
 * <HomeSidePanel />
 * ```
 */
const HomeSidePanel = ({ items, places }: HomeSidePanelProps) => {
  return (
    <div className="h-full w-[634px] shrink-0 overflow-y-scroll pc-scrollbar">
      <div className="flex w-[620px] flex-col gap-16 px-10 py-10">
        <LostFindActions />
        <div className="flex flex-col gap-9">
          <NeighborhoodItemSection items={items} />
          <PoliceBanner />
        </div>
        <NeighborhoodPlaceSection places={places} />
      </div>
    </div>
  );
};

export default HomeSidePanel;
