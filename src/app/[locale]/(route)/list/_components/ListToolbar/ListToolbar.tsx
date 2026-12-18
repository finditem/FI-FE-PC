import { useTranslations } from "next-intl";
import { Icon } from "@/components";

/**
 * 게시글 목록의 검색창, 필터 버튼, 글쓰기 버튼 줄입니다.
 *
 * @remarks
 * - 검색, 필터 패널, 글쓰기 메뉴가 아직 없어 모양만 있습니다.
 * - 글쓰기 버튼 테두리는 Figma의 흰 그라데이션 선(모서리 100%, 가운데 30%)을 `border-box` 배경으로 그립니다.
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

        {/* TODO(수현): 필터 패널을 옮길 때 지역·카테고리·기간 필터를 연다. */}
        <button
          type="button"
          className="flex h-12 min-w-20 items-center gap-1.5 rounded-[10px] bg-white px-3.5 text-body1-semibold text-neutral-normal-default outline outline-1 -outline-offset-1 outline-labelsVibrant-quaternary"
        >
          <Icon name="ListFilter" size={18} />
          {t("filter")}
        </button>
      </div>

      {/* TODO(수현): 글쓰기 메뉴(분실했어요·발견했어요 글쓰기)를 옮길 때 버튼 아래에 연다. */}
      <button
        type="button"
        className="flex h-12 items-center gap-2 rounded-full border border-[transparent] pl-[17px] pr-[19px] text-body1-semibold text-brand-subtle-default shadow-[0_4px_8px_rgba(0,0,0,0.1)] [background:linear-gradient(#00b76e,#00b76e)_padding-box,linear-gradient(135deg,#fff,rgba(255,255,255,0.3)_57%,#fff)_border-box]"
      >
        <Icon name="ListWrite" size={20} />
        {t("write")}
      </button>
    </div>
  );
};

export default ListToolbar;
