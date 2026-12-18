import { MOCK_LIST_POLICE_PAGES } from "@/mock/data";
import {
  ListBanner,
  ListEmpty,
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
        {/* TODO(수현): 필터 쿼리를 연결할 때 `region`·`category` 등 필터 쿼리가 있으면 `hasFilter`를 켠다. */}
        <ListToolbar hasFilter={false} />
        <ListScopeChips query={query} />

        {/* TODO(수현): 전체·우리동네 칩 목록(요약 줄이 있는 게시글 카드)을 퍼블리싱할 때 이 자리를 채운다. 그 전까지는 게시글이 없는 화면을 보여 준다. 게시글 검색을 옮기면 검색어가 있을 때 `noResult`를 보여 준다. */}
        {isPolice && policePage.posts.length > 0 ? (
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
          <ListEmpty variant="noPosts" />
        )}
      </div>
    </div>
  );
}
