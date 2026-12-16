import { MOCK_HOME_NEIGHBORHOOD_ITEMS, MOCK_HOME_NEIGHBORHOOD_PLACES } from "@/mock/data";
import { HomeMapArea, HomeSidePanel, MarkerPostSummary } from "./_components";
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
        <HomeSidePanel
          items={MOCK_HOME_NEIGHBORHOOD_ITEMS}
          places={MOCK_HOME_NEIGHBORHOOD_PLACES}
        />
      )}
      <HomeMapArea />
    </div>
  );
}
