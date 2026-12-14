import { MOCK_HOME_NEIGHBORHOOD_ITEMS, MOCK_HOME_NEIGHBORHOOD_PLACES } from "@/mock/data";
import {
  HomeMapArea,
  LostFindActions,
  MarkerPostSummary,
  NeighborhoodItemSection,
  NeighborhoodPlaceSection,
  PoliceBanner,
} from "./_components";
import { MARKER_ID } from "./_constants/HOME_CONST";

interface PageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function Home({ searchParams }: PageProps) {
  const isMarkerSelected = !!(await searchParams)[MARKER_ID];

  // TODO(수현): 게시글·장소 API를 옮길 때 mock 데이터를 동네 분실물, 동네 장소 응답으로 바꾼다.
  return (
    <div className="flex min-h-0 flex-1">
      {isMarkerSelected ? (
        <MarkerPostSummary />
      ) : (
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
      )}
      <HomeMapArea />
    </div>
  );
}
