import { getTranslations } from "next-intl/server";
import { MOCK_LIST_POLICE_PAGES } from "@/mock/data";
import {
  ListBanner,
  ListPagination,
  ListScopeChips,
  ListToolbar,
  PoliceListCard,
} from "./_components";
import parseListQuery from "./_utils/parseListQuery/parseListQuery";
import type { ListSearchParams } from "./_utils/parseListQuery/parseListQuery";

interface PageProps {
  searchParams: Promise<ListSearchParams>;
}

export default async function Page({ searchParams }: PageProps) {
  const query = parseListQuery(await searchParams);
  const t = await getTranslations("ListPage");

  // TODO(수현): 경찰청 유실물 API(`/public/lost`, `/public/found`)를 옮길 때 query.page로 요청한다.
  const policePage = MOCK_LIST_POLICE_PAGES[query.type];
  const isPolice = query.scope === "police";

  return (
    <div className="pb-16">
      <ListBanner
        query={query}
        counts={{ lost: policePage.lostCount, found: policePage.foundCount }}
      />

      <div className="mx-auto w-[1140px]">
        <ListToolbar />
        <ListScopeChips query={query} />

        {/* TODO(수현): 전체·우리동네 칩 목록(요약 줄이 있는 게시글 카드)을 퍼블리싱할 때 이 자리를 채운다. */}
        {isPolice ? (
          <>
            <ul className="mt-8 grid grid-cols-4 gap-x-5 gap-y-8">
              {policePage.posts.map((post) => (
                <PoliceListCard key={post.atcId} post={post} />
              ))}
            </ul>
            <div className="mt-16">
              <ListPagination query={query} totalPages={policePage.totalPages} />
            </div>
          </>
        ) : (
          <p className="py-20 text-center text-body1-medium text-layout-body-default">
            {t("preparing")}
          </p>
        )}
      </div>
    </div>
  );
}
