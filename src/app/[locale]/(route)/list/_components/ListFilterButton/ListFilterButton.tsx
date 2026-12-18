"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Filter } from "@/components";
import { LIST_FILTER_DEFAULTS } from "../../_constants/LIST_CONST";
import type { ListFilters } from "../../_types/ListFilter";
import ListFilterModal from "../ListFilterModal/ListFilterModal";

/**
 * 게시글 목록 툴바의 필터 버튼입니다. 누르면 화면 가운데에 필터 모달을 엽니다.
 *
 * @remarks
 * - 버튼은 공통 `Filter`의 `size="large"`입니다.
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

  const close = () => setIsOpen(false);

  // TODO(수현): 필터 쿼리를 연결할 때 적용한 값을 `region`, `category`, `findStatus`, `sort` 쿼리로 바꾸고 목록을 다시 불러온다.
  const handleApply = (next: ListFilters) => {
    setFilters(next);
    close();
  };

  return (
    <>
      <Filter
        size="large"
        ariaLabel={t("filterAriaLabel")}
        onSelected={false}
        icon={{ name: "ListFilter" }}
        aria-haspopup="dialog"
        onClick={() => setIsOpen(true)}
      >
        {t("filter")}
      </Filter>

      {isOpen && <ListFilterModal value={filters} onApply={handleApply} onClose={close} />}
    </>
  );
};

export default ListFilterButton;
