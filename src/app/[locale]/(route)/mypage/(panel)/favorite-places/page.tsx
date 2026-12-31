import { MOCK_MYPAGE_FAVORITE_PLACES } from "@/mock/data";
import { FavoritePlacesContent } from "./_components";

export default function Page() {
  // TODO(지권): 찜한 장소 API(`useGetUserMeFavoritePlaces`)를 옮길 때 mock 대신 응답과 무한 스크롤로 그린다.
  return <FavoritePlacesContent places={MOCK_MYPAGE_FAVORITE_PLACES} />;
}
