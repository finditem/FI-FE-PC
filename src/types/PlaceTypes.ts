export type PlaceType = "POPUP" | "CAFE" | "RESTAURANT";

export type PlaceStatus = "OPEN" | "UPCOMING" | "BREAK_TIME" | "CLOSED";

/** 장소 카드 한 장의 값입니다. 장소 API를 연결하면 FI-FE의 `PlaceSummary`로 바꿉니다. */
export interface Place {
  placeId: number;
  type: PlaceType;
  name: string;
  address: string;
  station: string;
  stationDistanceMeters: number;
  operationStatus: PlaceStatus;
  /** 팝업은 운영 기간(`07.11 ~ 07.13`), 카페·맛집은 운영 시간(`07:30~18:00`) */
  schedule: string;
  /** 아직 열지 않은 장소의 오픈 시각(`11:00`). 있으면 `schedule` 대신 오픈 시각을 보여 줍니다. */
  openAt?: string;
  /** 비어 있으면 회색 배경을 보여 줍니다. */
  thumbnailUrl: string;
  isFavorite: boolean;
}
