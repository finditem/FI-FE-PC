import { MOCK_NOTICES } from "@/mock/data";
import { NoticeListItem, NoticeStateMessage } from "../_components";
import filterNotices from "../_utils/filterNotices/filterNotices";
import parseNoticeQuery from "../_utils/parseNoticeQuery/parseNoticeQuery";

interface PageProps {
  searchParams: Promise<Record<string, string>>;
}

export default async function Page({ searchParams }: PageProps) {
  const query = parseNoticeQuery(new URLSearchParams(await searchParams));

  // TODO(지권): 공지사항 목록 API(`/notices`)를 옮길 때 검색어와 정렬을 넘겨 요청하고, FI-FE처럼 아래로 내리면 다음 공지를 이어서 불러온다.
  const notices = filterNotices(MOCK_NOTICES, query);

  if (notices.length === 0) return <NoticeStateMessage variant="empty" />;

  return (
    <ul>
      {notices.map((notice) => (
        <NoticeListItem key={notice.noticeId} notice={notice} />
      ))}
    </ul>
  );
}
