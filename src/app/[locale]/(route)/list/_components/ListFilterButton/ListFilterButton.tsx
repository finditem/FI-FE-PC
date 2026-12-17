"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Filter } from "@/components";
import { usePopoverOutsideClose } from "@/hooks";
import { LIST_FILTER_DEFAULTS } from "../../_constants/LIST_CONST";
import type { ListFilters } from "../../_types/ListFilter";
import ListFilterPanel from "../ListFilterPanel/ListFilterPanel";

/**
 * 게시글 목록 툴바의 필터 버튼입니다. 누르면 버튼 아래에 필터 패널을 열고, 다시 누르거나 바깥을 누르거나 Esc를 누르면 닫습니다.
 *
 * @remarks
 * - 버튼은 공통 `Filter`의 `size="large"`이고, 패널이 열려 있는 동안 선택 상태로 보입니다.
 * - 적용한 필터는 아직 이 컴포넌트 안에만 남고 목록에는 반영되지 않습니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <ListFilterButton />
 * ```
 */
const ListFilterButton = () => {
  const t = useTranslations("ListToolbar");
  const [isOpen, setIsOpen] = useState(false);
  const [filters, setFilters] = useState(LIST_FILTER_DEFAULTS);
  const anchorRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const close = () => setIsOpen(false);

  usePopoverOutsideClose(isOpen, anchorRef, panelRef, close);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // TODO(수현): 필터 쿼리를 연결할 때 적용한 값을 `region`, `category`, `findStatus`, `sort` 쿼리로 바꾸고 목록을 다시 불러온다.
  const handleApply = (next: ListFilters) => {
    setFilters(next);
    close();
  };

  return (
    <div className="relative">
      <div ref={anchorRef}>
        <Filter
          size="large"
          ariaLabel={t("filterAriaLabel")}
          onSelected={isOpen}
          icon={{ name: "ListFilter" }}
          aria-expanded={isOpen}
          aria-haspopup="dialog"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          {t("filter")}
        </Filter>
      </div>

      {isOpen && (
        <ListFilterPanel
          ref={panelRef}
          value={filters}
          onApply={handleApply}
          onClose={close}
          className="absolute left-0 top-[calc(100%+8px)] z-20"
        />
      )}
    </div>
  );
};

export default ListFilterButton;
