import {
  MOCK_HOME_FILTER_PLACES,
  MOCK_HOME_MARKER_POSTS,
  MOCK_HOME_NEIGHBORHOOD_ITEMS,
  MOCK_HOME_NEIGHBORHOOD_PLACES,
} from "@/mock/data";
import { HomeMapArea, HomeSidePanel, MarkerPostSummary, PlaceFilterPanel } from "./_components";
import {
  MARKER_ID,
  PLACE_FILTER_PARAM,
  PLACE_FILTER_TO_TYPE,
  type PlaceFilterValue,
} from "./_constants/HOME_CONST";

interface PageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function Home({ searchParams }: PageProps) {
  const params = await searchParams;
  const isMarkerSelected = !!params[MARKER_ID];
  const placeParam = params[PLACE_FILTER_PARAM];
  const placeValue =
    typeof placeParam === "string" && placeParam in PLACE_FILTER_TO_TYPE
      ? (placeParam as PlaceFilterValue)
      : null;

  // TODO(수현): 게시글·장소 API를 옮길 때 mock 데이터를 동네 분실물, 동네 장소 응답으로 바꾼다.
  return (
    <div className="flex min-h-0 flex-1">
      {isMarkerSelected ? (
        <MarkerPostSummary posts={MOCK_HOME_MARKER_POSTS} />
      ) : placeValue ? (
        <PlaceFilterPanel
          placeValue={placeValue}
          places={MOCK_HOME_FILTER_PLACES.filter(
            (place) => place.type === PLACE_FILTER_TO_TYPE[placeValue]
          )}
        />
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
