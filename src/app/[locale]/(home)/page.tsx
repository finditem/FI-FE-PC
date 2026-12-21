import {
  MOCK_HOME_FEED_POSTS,
  MOCK_HOME_FILTER_PLACES,
  MOCK_HOME_MARKER_POSTS,
  MOCK_HOME_NEIGHBORHOOD_ITEMS,
  MOCK_HOME_NEIGHBORHOOD_PLACES,
  MOCK_HOME_PLACE_PINS,
} from "@/mock/data";
import {
  HomeMapArea,
  HomeSidePanel,
  MarkerPostSummary,
  PlaceDetailPanel,
  PlaceFilterPanel,
  PostFeedPanel,
} from "./_components";
import {
  FEED_PARAM,
  FEED_PARAM_VALUE,
  MARKER_ID,
  PLACE_FILTER_PARAM,
  PLACE_FILTER_TO_TYPE,
  PLACE_ID_PARAM,
  SEARCH_PARAM,
  type PlaceFilterValue,
} from "./_constants/HOME_CONST";
import filterPostsBySearch from "./_utils/filterPostsBySearch/filterPostsBySearch";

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
  const isFeedOpen = params[FEED_PARAM] === FEED_PARAM_VALUE;
  const searchParam = params[SEARCH_PARAM];
  const search = typeof searchParam === "string" ? searchParam.trim() : "";

  // TODO(수현): 지도를 옮길 때 임시 장소 핀 대신 FI-FE처럼 장소 조회 결과로 지도에 핀을 그린다.
  const typePlaces = placeValue
    ? MOCK_HOME_FILTER_PLACES.filter((place) => place.type === PLACE_FILTER_TO_TYPE[placeValue])
    : [];
  // 핀을 고른 채 다른 장소 칩을 눌러도 고른 장소는 남기고, 동네 정보와 핀은 칩 종류로 바꾼다.
  const selectedPlace = placeValue
    ? MOCK_HOME_FILTER_PLACES.find((place) => String(place.placeId) === params[PLACE_ID_PARAM])
    : undefined;
  const placePins = MOCK_HOME_PLACE_PINS.flatMap(({ placeId, x, y }) => {
    const place = MOCK_HOME_FILTER_PLACES.find((item) => item.placeId === placeId);
    const isSelected = !!place && place === selectedPlace;
    if (!place || !placeValue || (!isSelected && !typePlaces.includes(place))) return [];

    const query = new URLSearchParams({ [PLACE_FILTER_PARAM]: placeValue });
    if (!isSelected) query.set(PLACE_ID_PARAM, String(placeId));

    return [
      {
        placeId,
        name: place.name,
        thumbnailUrl: place.thumbnailUrl,
        x,
        y,
        href: `/?${query}`,
        isSelected,
      },
    ];
  });

  // TODO(수현): 게시글·장소 API를 옮길 때 mock 데이터를 동네 분실물, 동네 장소, 게시글 목록 응답으로 바꾼다.
  return (
    <div className="flex min-h-0 flex-1">
      {isMarkerSelected ? (
        <MarkerPostSummary posts={MOCK_HOME_MARKER_POSTS} />
      ) : selectedPlace ? (
        <PlaceDetailPanel places={typePlaces} posts={MOCK_HOME_MARKER_POSTS} />
      ) : placeValue ? (
        <PlaceFilterPanel placeValue={placeValue} places={typePlaces} />
      ) : search ? (
        // TODO(수현): 게시글 API를 옮길 때 mock 대신 검색한 위치(`/main/posts/search-location`)의 게시글로 바꾼다.
        <PostFeedPanel posts={filterPostsBySearch(MOCK_HOME_FEED_POSTS, search)} isSearchResult />
      ) : isFeedOpen ? (
        <PostFeedPanel posts={MOCK_HOME_FEED_POSTS} />
      ) : (
        <HomeSidePanel
          items={MOCK_HOME_NEIGHBORHOOD_ITEMS}
          places={MOCK_HOME_NEIGHBORHOOD_PLACES}
        />
      )}
      <HomeMapArea placePins={placePins} />
    </div>
  );
}
