# 찜한 장소 작업 계획

Figma 찜한 장소 목록(22395:169387), 빈 화면(22395:169145), 스켈레톤(22564:189404)을 기준으로 한다. 동작과 문구는 FI-FE `mypage/favorite-places`의 `MypageFavoritePlacesContent`를 따른다. API가 없어 mock 데이터와 화면 상태로만 움직인다.

## 퍼블리싱

- [x] 홈의 `HomePlaceCard`, `HomePlaceCardSkeleton`을 `src/components/domain`의 `PlaceCard`, `PlaceCardSkeleton`으로 옮기고 홈도 같은 카드를 쓴다
- [x] `PlaceCard`: 주소 숨김(`showAddress`), 찜 변경 알림(`onFavoriteChange`), 오픈 시각(`openAt`) 추가
- [x] 장소 타입은 `src/types/PlaceTypes.ts`, 운영 상태와 종류 필터 상수는 `src/constants/PLACE_STATUS.ts`, `PLACE_FILTER_OPTIONS.ts`로 옮긴다
- [x] `layout.tsx`: 메타데이터와 제목
- [x] `_components/FavoritePlacesContent`: 종류 필터 칩, 개수 문구, 카드 목록, 빈 화면, 찜 해제
- [x] `_components/FavoritePlacesSkeleton`, `loading.tsx`: 불러오는 중 화면
- [x] `src/mock/data/mypagePlaces.data.ts`: `MOCK_MYPAGE_FAVORITE_PLACES`

## 다국어

- [x] 네임스페이스: `MyPageFavoritePlacesLayout`, `MyPageFavoritePlacesContent`, `MyPageFavoritePlacesSkeleton`. 홈의 `HomePlaceCard`는 `PlaceCard`로 이름을 바꾼다
- [x] ko, en에 함께 추가하고 `lint:i18n-literal`, `check:i18n-keys` 통과 확인

## API 연결 때 할 일

- [ ] `useGetUserMeFavoritePlaces` 응답과 무한 스크롤로 교체
- [ ] `usePlaceFavorite`로 찜 해제를 요청하고, 실패하면 목록을 되돌린다
