"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Icon } from "@/components";
import { usePopoverOutsideClose } from "@/hooks";
import { cn } from "@/utils";
import { FEED_FILTER_CHIP_STYLE, HOME_ITEM_CATEGORIES } from "../../../../_constants/HOME_CONST";
import type { HomeItemCategory } from "../../../../_types/HomeItem";

const OPTION_STYLE = "h-[52px] w-full shrink-0 text-body1-medium text-flatGray-900 flex-center";

interface CategoryFilterProps {
  /** 선택한 카테고리. 없으면 칩에 "카테고리"를 보여 주고 선택하지 않은 모양으로 그립니다. */
  selectedCategory?: HomeItemCategory;
  /** 드롭다운에서 고른 카테고리. "전체"를 고르면 `undefined`가 넘어옵니다. */
  onSelect: (category?: HomeItemCategory) => void;
}

/**
 * 게시글 목록 패널의 카테고리 칩과 드롭다운입니다. 칩을 누르면 아래에 전체와 카테고리 7종을 펼칩니다.
 *
 * @remarks
 * - 카테고리를 고르면 칩 라벨이 그 카테고리 이름으로 바뀌고 선택된 색으로 그려집니다.
 * - 드롭다운은 칩 바깥을 누르거나 항목을 고르면 닫힙니다.
 * - 드롭다운 스타일(반투명 배경, 흰 테두리)은 FI-FE `CategoryFilter`와 같은 `glass-card`를 씁니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <CategoryFilter selectedCategory={selectedCategory} onSelect={setCategory} />
 * ```
 */
const CategoryFilter = ({ selectedCategory, onSelect }: CategoryFilterProps) => {
  const t = useTranslations("PostFeedPanel");
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  usePopoverOutsideClose(isOpen, triggerRef, dropdownRef, () => setIsOpen(false));

  const handleSelect = (category?: HomeItemCategory) => {
    onSelect(category);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <div ref={triggerRef}>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-haspopup="true"
          onClick={() => setIsOpen((prev) => !prev)}
          className={cn(
            FEED_FILTER_CHIP_STYLE.base,
            selectedCategory ? FEED_FILTER_CHIP_STYLE.selected : FEED_FILTER_CHIP_STYLE.unselected,
            "gap-1 px-3.5"
          )}
        >
          {selectedCategory ? t(`category.${selectedCategory}`) : t("categoryFilter")}
          <Icon
            name="ArrowDownSmall"
            size={16}
            className={cn("transition-transform", isOpen && "rotate-180")}
          />
        </button>
      </div>

      {isOpen && (
        <div
          ref={dropdownRef}
          className="glass-card absolute left-0 top-[calc(100%+8px)] z-20 flex w-[104px] flex-col overflow-hidden rounded-2xl border border-white bg-flatGray-25/70"
        >
          <button type="button" onClick={() => handleSelect()} className={OPTION_STYLE}>
            {t("categoryAll")}
          </button>
          {HOME_ITEM_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={category === selectedCategory}
              onClick={() => handleSelect(category)}
              className={OPTION_STYLE}
            >
              {t(`category.${category}`)}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default CategoryFilter;
