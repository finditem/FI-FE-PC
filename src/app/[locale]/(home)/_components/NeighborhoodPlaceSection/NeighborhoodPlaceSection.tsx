"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Icon } from "@/components";
import { cn } from "@/utils";
import HomePlaceCard from "../HomePlaceCard/HomePlaceCard";
import HomePlaceCardSkeleton from "./_internal/HomePlaceCardSkeleton/HomePlaceCardSkeleton";
import { PLACE_FILTER_OPTIONS } from "../../_constants/HOME_CONST";
import type { HomePlace } from "../../_types/HomePlace";

type PlaceFilter = (typeof PLACE_FILTER_OPTIONS)[number];

// 카드 너비(216px)와 카드 사이 간격(20px)을 더한 값으로, 다음 버튼을 누르면 카드 한 장만큼 넘긴다.
const CARD_SCROLL_PX = 236;

/**
 * "찾는 동안 동네 구경하실래요?" 섹션입니다. 종류 필터 칩과 장소 카드 가로 목록, 다음 카드로 넘기는 버튼을 보여 줍니다.
 *
 * @param places - 보여 줄 장소 목록. 선택한 칩의 종류로 걸러 보여 줍니다. 넘기지 않으면 불러오는 중으로 보고 스켈레톤 카드 3개를 그리며, 다음 버튼은 숨깁니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <NeighborhoodPlaceSection places={places} />
 * <NeighborhoodPlaceSection />
 * ```
 */
const NeighborhoodPlaceSection = ({ places }: { places?: readonly HomePlace[] }) => {
  const t = useTranslations("NeighborhoodPlaceSection");
  const [filter, setFilter] = useState<PlaceFilter>("ALL");
  const listRef = useRef<HTMLUListElement>(null);

  // TODO(수현): 장소 API를 옮길 때 FI-FE의 NeighborhoodPlaceList처럼 종류별로 요청하고 로딩·오류·빈 상태를 붙인다.
  const filteredPlaces =
    filter === "ALL" ? places : places?.filter((place) => place.type === filter);

  return (
    <section className="flex w-full flex-col gap-7">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <h2 className="text-h1-bold text-labelsVibrant-primary">{t("title")}</h2>
          <p className="text-body2-medium text-labelsVibrant-secondary">{t("subtitle")}</p>
        </div>

        <div role="group" aria-label={t("filterAriaLabel")} className="flex gap-2">
          {PLACE_FILTER_OPTIONS.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={filter === option}
              onClick={() => setFilter(option)}
              className={cn(
                "h-9 rounded-full px-4 text-body2-semibold flex-center",
                filter === option
                  ? "text-neutralInversed-normal-enteredSelected bg-fill-neutralInversed-normal-enteredSelected"
                  : "border border-labelsVibrant-quaternary bg-white text-neutralInversed-normal-default"
              )}
            >
              {t(`filter.${option}`)}
            </button>
          ))}
        </div>
      </div>

      {/* 카드 목록은 패널 오른쪽 여백까지 이어지도록 오른쪽 안쪽 여백만큼 넓힌다. */}
      <div className="relative -mr-10">
        <ul
          ref={listRef}
          aria-busy={!filteredPlaces}
          aria-label={filteredPlaces ? undefined : t("loadingLabel")}
          className="flex gap-5 scroll-smooth pr-10 no-scrollbar"
        >
          {filteredPlaces ? (
            filteredPlaces.map((place) => (
              <li key={place.placeId}>
                <HomePlaceCard place={place} />
              </li>
            ))
          ) : (
            <HomePlaceCardSkeleton />
          )}
        </ul>
        {filteredPlaces && filteredPlaces.length > 2 && (
          <button
            type="button"
            aria-label={t("nextAriaLabel")}
            onClick={() => listRef.current?.scrollBy({ left: CARD_SCROLL_PX })}
            className="absolute left-[492px] top-1/2 size-12 -translate-y-1/2 rounded-full border-[0.6px] border-labelsVibrant-quaternary bg-white shadow-[0_2.74px_2.74px_rgba(0,0,0,0.08),0_0_0.69px_rgba(0,0,0,0.05)] flex-center"
          >
            <Icon name="ArrowRightLong" size={24} className="text-labelsVibrant-primary" />
          </button>
        )}
      </div>
    </section>
  );
};

export default NeighborhoodPlaceSection;
