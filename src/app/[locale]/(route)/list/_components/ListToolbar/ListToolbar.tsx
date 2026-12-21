import { useTranslations } from "next-intl";
import { Icon } from "@/components";
import ListFilterButton from "../ListFilterButton/ListFilterButton";
import ListWriteButton from "../ListWriteButton/ListWriteButton";

/**
 * 게시글 목록의 검색창, 필터 버튼, 글쓰기 버튼 줄입니다.
 *
 * @remarks
 * - 검색은 아직 모양만 있습니다. 필터 버튼은 `ListFilterButton`이 필터 모달을, 글쓰기 버튼은 `ListWriteButton`이 글쓰기 메뉴를 엽니다.
 * - 필터가 걸려 있으면 검색 placeholder에서 주소를 빼고 제목과 내용만 안내합니다.
 *
 * @param hasFilter - 지역·카테고리 등 필터가 하나라도 걸려 있는지 여부. 기본값은 `false`입니다.
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <ListToolbar hasFilter={false} />
 * ```
 */
const ListToolbar = ({ hasFilter = false }: { hasFilter?: boolean }) => {
  const t = useTranslations("ListToolbar");

  return (
    <div className="flex items-center justify-between py-10">
      <div className="flex gap-3">
        {/* TODO(수현): 게시글 검색을 옮길 때 입력값으로 `?keyword` 검색과 지우기 버튼을 연결한다. */}
        <label className="flex h-12 w-[450px] items-center gap-2 rounded-[10px] px-5 bg-fill-neutral-subtle-default">
          <Icon name="Search" size={16} className="text-flatGray-500" />
          <span className="sr-only">{t("searchLabel")}</span>
          <input
            type="search"
            placeholder={t(hasFilter ? "searchPlaceholderFiltered" : "searchPlaceholder")}
            className="min-w-0 flex-1 bg-[transparent] text-body1-regular text-labelsVibrant-primary outline-none placeholder:text-neutral-normal-placeholder"
          />
        </label>

        <ListFilterButton />
      </div>

      <ListWriteButton />
    </div>
  );
};

export default ListToolbar;
