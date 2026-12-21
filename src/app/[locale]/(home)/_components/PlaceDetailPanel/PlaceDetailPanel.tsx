"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Icon, PostListCard } from "@/components";
import type { PostListCardPost } from "@/components";
import { cn } from "@/utils";
import { PLACE_DETAIL_TABS } from "../../_constants/HOME_CONST";
import type { PlaceDetailTab } from "../../_constants/HOME_CONST";
import type { HomePlace } from "../../_types/HomePlace";
import PlaceFilterListItem from "../PlaceFilterListItem/PlaceFilterListItem";

const EMPTY_STYLE = "w-[620px] py-6 text-center text-body2-medium text-layout-body-default";

interface PlaceDetailPanelProps {
  /** 동네 정보 탭에 보여 줄 장소. 고른 장소와 같은 종류의 장소를 넘깁니다. */
  places: readonly HomePlace[];
  /** 근처 분실물 탭에 보여 줄 게시글 */
  posts: readonly PostListCardPost[];
}

/**
 * 지도에서 장소 핀을 골랐을 때 왼쪽 패널에 보여 주는 장소 선택 패널입니다. FI-FE `PlaceDetailSheetContent`를 따릅니다.
 *
 * @remarks
 * - 위쪽 동네 정보 / 근처 분실물 탭은 고정되고, 아래 목록만 스크롤됩니다. 처음에는 동네 정보 탭이 열립니다.
 * - 동네 정보는 고른 장소와 같은 종류의 장소 목록, 근처 분실물은 게시글 카드 목록입니다.
 * - 너비는 홈 왼쪽 패널과 같은 634px(목록 620px + 스크롤바 14px)입니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <PlaceDetailPanel places={popupPlaces} posts={nearbyPosts} />
 * ```
 */
const PlaceDetailPanel = ({ places, posts }: PlaceDetailPanelProps) => {
  const t = useTranslations("PlaceDetailPanel");
  const [tab, setTab] = useState<PlaceDetailTab>(PLACE_DETAIL_TABS[0].value);

  return (
    <section className="flex h-full w-[634px] shrink-0 flex-col">
      <div className="w-[620px] shrink-0 bg-white px-10 py-8">
        {/* Figma 탭 바깥 모서리(9.2px)는 대응하는 값이 없어 그대로 쓴다. */}
        <div
          role="tablist"
          aria-label={t("tabListLabel")}
          className="flex gap-1 rounded-[9.2px] p-1 bg-fill-neutral-strong-default"
        >
          {PLACE_DETAIL_TABS.map(({ value, icon }) => {
            const isSelected = value === tab;

            return (
              <button
                key={value}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setTab(value)}
                className={cn(
                  "flex h-[46px] flex-1 items-center justify-center gap-2 rounded-[10px] text-body1-medium text-labelsVibrant-primary",
                  isSelected && "font-bold bg-fill-neutral-normal-default"
                )}
              >
                <Icon name={icon} size={20} />
                {t(`${value}Tab`)}
              </button>
            );
          })}
        </div>
      </div>

      {/* TODO(수현): 장소 API를 옮길 때 FI-FE처럼 고른 장소 반경 안의 장소와 `nearby-posts` 게시글을 불러오고 로딩·오류 상태를 붙인다. */}
      <div role="tabpanel" className="min-h-0 flex-1 overflow-y-scroll pc-scrollbar">
        {tab === "place" ? (
          places.length > 0 ? (
            <ul className="flex w-[620px] flex-col gap-4 px-10 pb-10">
              {places.map((place) => (
                <PlaceFilterListItem key={place.placeId} place={place} />
              ))}
            </ul>
          ) : (
            <p className={EMPTY_STYLE}>{t("emptyPlace")}</p>
          )
        ) : posts.length > 0 ? (
          <ul className="w-[620px]">
            {posts.map((post) => (
              <PostListCard key={post.postId} post={post} />
            ))}
          </ul>
        ) : (
          <p className={EMPTY_STYLE}>{t("emptyPost")}</p>
        )}
      </div>
    </section>
  );
};

export default PlaceDetailPanel;
