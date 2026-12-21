"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { Filter } from "@/components";
import { LIST_SCOPES } from "../../_constants/LIST_CONST";
import buildListHref from "../../_utils/buildListHref/buildListHref";
import type { ListQuery } from "../../_utils/parseListQuery/parseListQuery";

/**
 * 게시글 목록의 전체·우리동네·경찰청 칩입니다. 칩을 누르면 `?scope` 쿼리를 바꾸고 1페이지로 돌아갑니다.
 *
 * @remarks
 * - 공통 `Filter` 칩으로 그려 기본, hover, pressed, 선택 상태를 Figma 필터 칩과 같게 보여 줍니다.
 * - 칩 아이콘은 펼침 화살표가 아니므로 선택되어도 뒤집지 않습니다.
 * - 이미 고른 칩을 다시 누르면 이동하지 않습니다.
 *
 * @param query - 현재 탭, 칩, 페이지
 *
 * @author suhyeon
 *
 * @example
 * ```tsx
 * <ListScopeChips query={query} />
 * ```
 */
const ListScopeChips = ({ query }: { query: ListQuery }) => {
  const t = useTranslations("ListScopeChips");
  const router = useRouter();

  return (
    <div role="group" aria-label={t("ariaLabel")} className="flex gap-3">
      {LIST_SCOPES.map(({ value, icon, iconHeight }) => {
        const active = value === query.scope;

        return (
          <Filter
            key={value}
            ariaLabel={t(value)}
            onSelected={active}
            icon={{ name: icon, width: 18, height: iconHeight }}
            rotateIconOnSelected={false}
            onClick={() => {
              if (!active) router.push(buildListHref({ ...query, scope: value, page: 1 }));
            }}
          >
            {t(value)}
          </Filter>
        );
      })}
    </div>
  );
};

export default ListScopeChips;
