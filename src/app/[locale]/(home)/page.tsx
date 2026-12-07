import { Suspense } from "react";
import {
  MOCK_HOME_FEED_POSTS,
  MOCK_HOME_NEIGHBORHOOD_ITEMS,
  MOCK_HOME_NEIGHBORHOOD_PLACES,
} from "@/mock/data";
import {
  HomeMapArea,
  HomePanel,
  LostFindActions,
  NeighborhoodItemSection,
  NeighborhoodPlaceSection,
  PoliceBanner,
} from "./_components";

export default function Home() {
  // TODO(수현): 게시글·장소 API를 옮길 때 mock 데이터를 동네 분실물, 동네 장소, 게시글 목록 응답으로 바꾼다.
  const defaultPanel = (
    <div className="h-full w-[634px] shrink-0 overflow-y-scroll pc-scrollbar">
      <div className="flex w-[620px] flex-col gap-16 px-10 py-10">
        <LostFindActions />
        <div className="flex flex-col gap-9">
          <NeighborhoodItemSection items={MOCK_HOME_NEIGHBORHOOD_ITEMS} />
          <PoliceBanner />
        </div>
        <NeighborhoodPlaceSection places={MOCK_HOME_NEIGHBORHOOD_PLACES} />
      </div>
    </div>
  );

  return (
    <div className="flex min-h-0 flex-1">
      {/* HomePanel이 쿼리(`?feed`)를 읽어 정적 렌더링 중 Suspense 경계가 필요하다. */}
      <Suspense fallback={defaultPanel}>
        <HomePanel feedPosts={MOCK_HOME_FEED_POSTS}>{defaultPanel}</HomePanel>
      </Suspense>
      <HomeMapArea />
    </div>
  );
}
