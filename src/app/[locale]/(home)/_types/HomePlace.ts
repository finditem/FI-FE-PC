export type HomePlaceType = "POPUP" | "CAFE" | "RESTAURANT";

export type HomePlaceStatus = "OPEN" | "UPCOMING" | "BREAK_TIME" | "CLOSED";

/** 동네 장소 카드 한 장의 값입니다. 장소 API를 연결하면 FI-FE의 `PlaceSummary`로 바꿉니다. */
export interface HomePlace {
  placeId: number;
  type: HomePlaceType;
  name: string;
  address: string;
  station: string;
  stationDistanceMeters: number;
  operationStatus: HomePlaceStatus;
  /** 팝업은 운영 기간(`07.11 ~ 07.13`), 카페·맛집은 운영 시간(`07:30~18:00`) */
  schedule: string;
  /** 비어 있으면 회색 배경을 보여 줍니다. */
  thumbnailUrl: string;
  isFavorite: boolean;
}
