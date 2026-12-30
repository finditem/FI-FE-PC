"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { EmptyState, Filter, PlaceCard } from "@/components";
import { PLACE_FILTER_OPTIONS } from "@/constants/PLACE_FILTER_OPTIONS";
import { useToast } from "@/context/ToastContext";
import type { Place } from "@/types/PlaceTypes";

type PlaceFilter = (typeof PLACE_FILTER_OPTIONS)[number];

/**
 * 찜한 장소 목록입니다. 종류 필터 칩, 개수 문구, 장소 카드를 보여 줍니다. Figma `22395:169387`과 빈 화면 `22395:169145`를 따릅니다.
 *
 * @remarks
 * - 찜을 해제하면 카드가 목록에서 바로 빠지고 토스트로 알립니다. 누른 버튼이 사라지므로 포커스는 목록 영역으로 옮깁니다.
 * - 개수는 FI-FE처럼 고른 종류의 장소만 셉니다.
 * - 찜한 장소가 하나도 없으면 칩 없이 빈 상태만, 고른 종류에만 없으면 칩과 빈 상태를 보여 줍니다.
 *
 * @param places - 처음 보여 줄 찜한 장소 목록
 *
 * @author jikwon
 *
 * @example
 * ```tsx
 * <FavoritePlacesContent places={places} />
 * ```
 */
const FavoritePlacesContent = ({ places: initialPlaces }: { places: readonly Place[] }) => {
  const t = useTranslations("MyPageFavoritePlacesContent");
  const { addToast } = useToast();
  const [places, setPlaces] = useState(initialPlaces);
  const [filter, setFilter] = useState<PlaceFilter>("ALL");
  const sectionRef = useRef<HTMLElement>(null);

  const filteredPlaces =
    filter === "ALL" ? places : places.filter((place) => place.type === filter);

  // TODO(지권): 찜 API를 옮길 때 FI-FE의 usePlaceFavorite로 해제를 요청하고, 실패하면 목록을 되돌린다.
  const removePlace = (placeId: number) => {
    setPlaces((prev) => prev.filter((place) => place.placeId !== placeId));
    addToast(t("removeSuccess"), "success");
    sectionRef.current?.focus();
  };

  return (
    <section
      ref={sectionRef}
      tabIndex={-1}
      aria-label={t("listAriaLabel")}
      className="flex flex-col gap-2 focus:outline-none"
    >
      {places.length > 0 && (
        <div role="group" aria-label={t("filterAriaLabel")} className="flex gap-2">
          {PLACE_FILTER_OPTIONS.map((option) => (
            <Filter
              key={option}
              size="small"
              ariaLabel={t(`filter.${option}`)}
              onSelected={filter === option}
              onClick={() => setFilter(option)}
            >
              {t(`filter.${option}`)}
            </Filter>
          ))}
        </div>
      )}

      {filteredPlaces.length > 0 ? (
        <div>
          <p
            aria-live="polite"
            className="flex h-[45px] items-center text-body2-medium text-labelsVibrant-primary"
          >
            <span>
              {t.rich("totalCount", {
                count: filteredPlaces.length,
                strong: (chunks) => (
                  <strong className="text-body2-semibold text-brand-strongUseThis-default">
                    {chunks}
                  </strong>
                ),
              })}
            </span>
          </p>
          <ul className="flex flex-wrap gap-8">
            {filteredPlaces.map((place) => (
              <li key={place.placeId}>
                <PlaceCard
                  place={place}
                  showAddress={false}
                  onFavoriteChange={() => removePlace(place.placeId)}
                />
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <EmptyState
          icon="PlaceMarker"
          title={t("emptyTitle")}
          description={t("emptyDescription")}
        />
      )}
    </section>
  );
};

export default FavoritePlacesContent;
